import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Certificate ID is required' }, { status: 400 });
    }

    const certDir = path.join(process.cwd(), 'public', 'certificates', id);
    
    // Check if directory exists
    if (!fs.existsSync(certDir) || !fs.statSync(certDir).isDirectory()) {
      return NextResponse.json({ error: 'Certificate not found' }, { status: 404 });
    }

    const infoPath = path.join(certDir, 'info.txt');
    
    let info = {
        id: id,
        title: `Certificate ${id}`,
        category: '鉴定证书',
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
         info.image = `/certificates/${id}/${info.image}`;
    }
    
    if (!info.image) {
        const extensions = ['.jpg', '.jpeg', '.png', '.webp'];
        for (const ext of extensions) {
            if (fs.existsSync(path.join(certDir, `image${ext}`))) {
                info.image = `/certificates/${id}/image${ext}`;
                break;
            }
        }
    }
    
    return NextResponse.json(info);
  } catch (error) {
    console.error('Error reading certificate:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
