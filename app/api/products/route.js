import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const productsDir = path.join(process.cwd(), 'public', 'products');
    
    if (!fs.existsSync(productsDir)) {
      return NextResponse.json([]);
    }

    const folders = fs.readdirSync(productsDir).filter(file => {
        try {
          return fs.statSync(path.join(productsDir, file)).isDirectory();
        } catch (e) {
          return false;
        }
    });

    const products = folders.map(folder => {
        const folderPath = path.join(productsDir, folder);
        const infoPath = path.join(folderPath, 'info.txt');
        
        let info = {
            id: folder,
            title: `Item ${folder}`,
            category: '杂项',
            period: '',
            desc: '',
            image: ''
        };

        if (fs.existsSync(infoPath)) {
            const content = fs.readFileSync(infoPath, 'utf-8');
            const lines = content.split('\n');
            let currentKey = '';
            
            lines.forEach(line => {
               const match = line.match(/^([a-zA-Z]+):\s*(.*)/);
               
               if (match) {
                   const key = match[1].toLowerCase();
                   currentKey = key;
                   
                   if (key === 'description') {
                       if (match[2] && match[2].trim()) info.desc = match[2].trim();
                   } else {
                       info[key] = match[2].trim();
                   }
               } else if (currentKey === 'description') {
                   info.desc += (info.desc ? '\n' : '') + line.trim();
               }
            });
        }
        
        if (info.image && !info.image.startsWith('http') && !info.image.startsWith('/')) {
             info.image = `/products/${folder}/${info.image}`;
        }
        
        if (!info.image) {
            const extensions = ['.jpg', '.jpeg', '.png', '.webp'];
            for (const ext of extensions) {
                if (fs.existsSync(path.join(folderPath, `image${ext}`))) {
                    info.image = `/products/${folder}/image${ext}`;
                    break;
                }
            }
        }
        
        return info;
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error('Error reading products:', error);
    return NextResponse.json([]);
  }
}
