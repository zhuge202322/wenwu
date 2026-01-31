"use client";
import React, { useState, useEffect } from 'react';
import { Menu, ChevronRight, X, Maximize2 } from 'lucide-react';
import Link from 'next/link';

// 开场动画组件：古画展卷
const IntroSequence = ({ onComplete }) => {
  const [stage, setStage] = useState(0); // 0: init, 1: unroll, 2: text, 3: button

  useEffect(() => {
    // 阶段1: 展卷
    const t1 = setTimeout(() => setStage(1), 500);
    // 阶段2: 文字显现
    const t2 = setTimeout(() => setStage(2), 3000);
    // 阶段3: 入口显现
    const t3 = setTimeout(() => setStage(3), 5000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#1a1a1a] flex flex-col items-center justify-center overflow-hidden">
      
      {/* 卷轴容器 */}
      <div 
        className="relative h-[40vh] md:h-[50vh] transition-all duration-[2500ms] ease-in-out flex items-center justify-center"
        style={{ 
          width: stage >= 1 ? '90vw' : '0px',
          maxWidth: '1200px'
        }}
      >
        
        {/* 左轴杆 */}
        <div 
          className="absolute left-0 top-0 h-full w-4 md:w-6 bg-gradient-to-r from-[#4a3b32] via-[#5d4a3d] to-[#2c221c] rounded-l-full shadow-2xl z-20 transform -translate-x-full border-r border-[#3e3028]"
        >
          <div className="absolute -top-3 md:-top-5 left-1/2 -translate-x-1/2 w-5 md:w-7 h-6 md:h-10 bg-[#e6e6e0] rounded-sm shadow-md border-b border-stone-300 flex flex-col justify-center items-center">
              <div className="w-full h-[1px] bg-stone-300 mb-1"></div>
          </div>
          <div className="absolute -bottom-3 md:-bottom-5 left-1/2 -translate-x-1/2 w-5 md:w-7 h-6 md:h-10 bg-[#e6e6e0] rounded-sm shadow-md border-t border-stone-300 flex flex-col justify-center items-center">
              <div className="w-full h-[1px] bg-stone-300 mt-1"></div>
          </div>
        </div>

        {/* 右轴杆 */}
        <div 
          className="absolute right-0 top-0 h-full w-4 md:w-6 bg-gradient-to-l from-[#4a3b32] via-[#5d4a3d] to-[#2c221c] rounded-r-full shadow-2xl z-20 transform translate-x-full border-l border-[#3e3028]"
        >
           <div className="absolute -top-3 md:-top-5 left-1/2 -translate-x-1/2 w-5 md:w-7 h-6 md:h-10 bg-[#e6e6e0] rounded-sm shadow-md border-b border-stone-300 flex flex-col justify-center items-center">
              <div className="w-full h-[1px] bg-stone-300 mb-1"></div>
           </div>
           <div className="absolute -bottom-3 md:-bottom-5 left-1/2 -translate-x-1/2 w-5 md:w-7 h-6 md:h-10 bg-[#e6e6e0] rounded-sm shadow-md border-t border-stone-300 flex flex-col justify-center items-center">
              <div className="w-full h-[1px] bg-stone-300 mt-1"></div>
           </div>
        </div>

        {/* 画芯 (Content) */}
        <div className="relative h-full w-full overflow-hidden bg-[#eaddcf] shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 opacity-80 mix-blend-multiply transition-opacity duration-1000"
               style={{
                 backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/c/c6/Dwelling_in_the_Fuchun_Mountains.jpg")',
                 backgroundSize: 'cover',
                 backgroundPosition: 'center', 
                 filter: 'sepia(0.3) contrast(0.95)'
               }}
          ></div>
          
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] opacity-30 pointer-events-none"></div>
          
          {/* 左下角题字与印章 - 强制竖排布局 */}
          <div className={`absolute bottom-6 left-8 md:left-16 z-10 flex flex-col items-center gap-4 transition-opacity duration-1000 ${stage >= 1 ? 'opacity-90' : 'opacity-0'}`}>
              
              {/* 签名：Flex Column 强制竖排 */}
              <div className="flex flex-col gap-2 text-lg md:text-xl text-[#2c1e1e] select-none font-medium mix-blend-multiply"
                   style={{ 
                     fontFamily: '"STKaiti", "KaiTi", "楷体", "LiSu", "SimSun", "Songti SC", serif',
                     textShadow: '0.5px 0.5px 0px rgba(0,0,0,0.2)'
                   }}>
                 <span>保</span>
                 <span>利</span>
                 <span>永</span>
                 <span>安</span>
              </div>

              {/* 印章 */}
              <div className="w-6 h-6 md:w-7 md:h-7 border border-[#8B2E2E] p-0.5 rounded-sm bg-[#8B2E2E]/5 mix-blend-multiply shadow-sm transform -rotate-2">
                 <div className="w-full h-full border border-[#8B2E2E] flex items-center justify-center">
                    <span className="text-[8px] md:text-[10px] text-[#8B2E2E] font-serif font-bold leading-none writing-vertical-rl pt-0.5">永安</span>
                 </div>
              </div>
          </div>

          <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/20 to-transparent pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/20 to-transparent pointer-events-none"></div>
        </div>
      </div>

      {/* 题词区域 */}
      <div className={`absolute z-30 flex gap-16 md:gap-32 transition-all duration-[2000ms] ease-out ${stage >= 2 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'}`}>
        <div className="flex flex-col items-center">
           <div className="w-8 h-8 border border-[#8B2E2E] text-[#8B2E2E] text-[10px] flex items-center justify-center rounded-sm mb-6 opacity-80 bg-[#eaddcf]/10 backdrop-blur-[1px]">
              瑰宝
           </div>
           <h1 className="writing-vertical-rl text-4xl md:text-5xl lg:text-6xl text-[#1a1110] tracking-[0.2em] select-none leading-relaxed drop-shadow-md"
               style={{ 
                 fontFamily: '"STKaiti", "KaiTi", "楷体", "LiSu", "SimSun", "Songti SC", serif',
                 textShadow: '1px 1px 2px rgba(255,255,255,0.2)'
               }}>
             藏古今之瑰宝
           </h1>
        </div>
        
        <div className="mt-20 md:mt-32 flex flex-col items-center">
           <div className="w-8 h-8 border border-[#8B2E2E] text-[#8B2E2E] text-[10px] flex items-center justify-center rounded-sm mb-6 opacity-80 bg-[#eaddcf]/10 backdrop-blur-[1px]">
              精华
           </div>
           <h1 className="writing-vertical-rl text-4xl md:text-5xl lg:text-6xl text-[#1a1110] tracking-[0.2em] select-none leading-relaxed drop-shadow-md"
               style={{ 
                 fontFamily: '"STKaiti", "KaiTi", "楷体", "LiSu", "SimSun", "Songti SC", serif',
                 textShadow: '1px 1px 2px rgba(255,255,255,0.2)'
               }}>
             集中外之精华
           </h1>
        </div>
      </div>

      {/* 入阁按钮 */}
      <div 
        className={`absolute bottom-12 md:bottom-20 z-40 transition-all duration-1000 transform ${stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <button 
          onClick={onComplete}
          className="group flex flex-col items-center gap-3 text-[#dcdcdc] hover:text-white transition-colors cursor-pointer"
        >
          <div className="w-14 h-14 border border-[#888] rounded-full flex items-center justify-center group-hover:border-[#b83b3b] group-hover:bg-[#b83b3b] transition-all duration-500 bg-black/20 backdrop-blur-sm">
            <ChevronRight size={22} className="group-hover:rotate-90 transition-transform duration-500" />
          </div>
          <span className="text-xs tracking-[0.5em] font-serif text-[#bbb] group-hover:text-white transition-colors">入 阁 鉴 赏</span>
        </button>
      </div>
    </div>
  );
};

// 主页面组件
const MainGallery = ({ initialItems }) => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('全部');

  // 默认数据作为后备
  const defaultCollections = [
    {
      id: 1,
      title: "北宋 汝窑天青釉葵花洗",
      category: "瓷器",
      period: "北宋 (960-1127)",
      desc: "雨过天青云破处，这般颜色做将来。通体施天青釉，釉层肥厚，开片细密。底有支钉烧造痕迹，为宫廷御用之物，存世极少，温润如玉。",
      image: "https://images.unsplash.com/photo-1610960012270-c75024227914?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "王羲之 《平安帖》 摹本",
      category: "书画",
      period: "唐摹本",
      desc: "笔法精妙，结体妍美。虽为摹本，亦可见右军风采，神韵兼备。行笔流畅，点画之间尽显魏晋风度，为历代书家所推崇。",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "清乾隆 掐丝珐琅缠枝莲纹尊",
      category: "杂项",
      period: "清乾隆",
      desc: "铜胎，掐丝精细，填釉饱满。色彩斑斓而不失雅致，宫廷造办处精品。纹饰繁复，寓意吉祥，展现了乾隆时期登峰造极的珐琅工艺。",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "汉代 白玉龙纹璧",
      category: "玉器",
      period: "西汉",
      desc: "玉质温润，沁色古朴。浮雕螭龙纹生动有力，尽显大汉雄风。璧身厚重，纹饰流畅，既是礼器，亦显佩戴者之尊贵身份。",
      image: "https://images.unsplash.com/photo-1608371945196-167908c0c723?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 5,
      title: "明式 黄花梨透雕靠背椅",
      category: "家具",
      period: "明晚期",
      desc: "选材考究，纹理如行云流水。造型简练，线条优美，文人书房之雅器。靠背透雕麒麟纹，刀法圆润，包浆醇厚，尽显明式家具之简素美。",
      image: "https://images.unsplash.com/photo-1505693314120-0d443867891e?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 6,
      title: "青花海水江崖纹梅瓶",
      category: "瓷器",
      period: "明永乐",
      desc: "小口短颈，丰肩敛腹。通体绘海水江崖，波涛汹涌，气势磅礴。青花发色浓艳，铁锈斑深入胎骨，为永乐官窑之典型器。",
      image: "https://images.unsplash.com/photo-1616223201460-128a1c97f1f0?q=80&w=800&auto=format&fit=crop"
    }
  ];

  // 如果有文件数据，优先使用，否则使用默认
  // 或者可以将两者合并： const collections = [...(initialItems || []), ...defaultCollections];
  // 考虑到用户想替换，我们优先用 initialItems，如果为空则用默认，避免页面空白
  const collections = (initialItems && initialItems.length > 0) ? initialItems : defaultCollections;

  const filteredItems = filter === '全部' ? collections : collections.filter(c => c.category === filter);

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#2C2A29] font-serif selection:bg-[#8B2E2E] selection:text-white pb-20">
      {/* 顶部极简导航 */}
      <nav className="fixed top-0 w-full z-40 bg-[#F9F8F4]/95 backdrop-blur-md py-6 px-12 flex justify-between items-center border-b border-[#e5e5e5]/50 transition-all duration-300">
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="w-10 h-10 bg-[#8B2E2E] text-[#F9F8F4] flex items-center justify-center text-sm font-bold rounded-sm shadow-sm group-hover:bg-[#7a2626] transition-colors font-serif">
            珍
          </div>
          <span className="tracking-[0.3em] text-xl font-bold text-[#1a1a1a]">珍宝阁</span>
        </div>
        <div className="hidden md:flex gap-12 text-sm text-[#666]">
          {['馆藏精品', '学术研究', '关于我们', '联系预约'].map(item => (
            <Link 
              key={item} 
              href={item === '关于我们' ? '/about' : '#'}
              className="hover:text-[#8B2E2E] transition-colors tracking-[0.2em] relative group py-2"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#8B2E2E] transition-all duration-300 group-hover:w-full opacity-50"></span>
            </Link>
          ))}
        </div>
        <Menu className="w-6 h-6 text-[#1a1a1a] md:hidden cursor-pointer hover:text-[#8B2E2E] transition-colors" />
      </nav>

      {/* 头部留白与标题 */}
      <header className="pt-48 pb-24 px-8 max-w-5xl mx-auto text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <span className="inline-block text-[#8B2E2E] text-[10px] tracking-[0.6em] mb-6 uppercase border-b border-[#8B2E2E]/30 pb-2">The Heritage Collection</span>
        <h1 className="text-5xl md:text-7xl font-light tracking-[0.2em] text-[#1a1a1a] mb-12 relative inline-block">
          <span className="relative z-10">物 华 天 宝</span>
          <div className="absolute -top-10 -right-10 w-24 h-24 border border-[#e5e5e5] rounded-full -z-0 opacity-50"></div>
        </h1>
        
        <p className="text-[#666] max-w-2xl mx-auto leading-loose text-base md:text-lg font-light tracking-wide">
          每一件藏品，都是一段凝固的历史。<br/>
          在这里，我们不谈价格，只论风骨。
        </p>
        
        <div className="mt-12 mb-16">
           <div className="w-[1px] h-16 bg-gradient-to-b from-[#8B2E2E] to-transparent mx-auto opacity-30"></div>
        </div>

        {/* 分类筛选 */}
        <div className="flex justify-center flex-wrap gap-8 md:gap-12">
          {['全部', '瓷器', '书画', '玉器', '家具', '杂项'].map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`pb-2 text-sm tracking-[0.3em] transition-all duration-500 relative group ${filter === cat ? 'text-[#8B2E2E]' : 'text-[#999] hover:text-[#555]'}`}
            >
              {cat}
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#8B2E2E] transition-all duration-300 ${filter === cat ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}></span>
            </button>
          ))}
        </div>
      </header>

      {/* 网格展示区 */}
      <main className="px-6 md:px-12 pb-32 max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative cursor-pointer flex flex-col items-center"
              onClick={() => setSelectedItem(item)}
            >
              {/* 图片容器 */}
              <div className="w-full aspect-[4/5] relative overflow-hidden bg-[#f0ede6] shadow-sm group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-700 ease-out mb-8">
                {/* 装饰边框 */}
                <div className="absolute inset-4 border border-[#e5e5e5] z-20 pointer-events-none group-hover:inset-5 transition-all duration-700"></div>
                
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform transition-transform duration-[1.5s] group-hover:scale-105 filter saturate-[0.85] group-hover:saturate-100"
                  loading="lazy"
                />
                
                {/* 悬停遮罩 */}
                <div className="absolute inset-0 bg-[#2C2A29]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-10">
                  <div className="w-16 h-16 rounded-full bg-[#F9F8F4]/95 backdrop-blur-sm flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-500 text-[#8B2E2E] shadow-xl border border-[#8B2E2E]/10">
                    <Maximize2 size={24} strokeWidth={1.2} />
                  </div>
                </div>
              </div>

              {/* 文字信息 */}
              <div className="text-center group-hover:-translate-y-2 transition-transform duration-500">
                <span className="text-[10px] text-[#8B2E2E] tracking-[0.2em] uppercase mb-2 block border border-[#8B2E2E]/20 inline-block px-2 py-0.5 rounded-sm">{item.category} · {item.period}</span>
                <h3 className="text-xl text-[#1a1a1a] tracking-[0.1em] group-hover:text-[#8B2E2E] transition-colors font-medium mb-3">
                  {item.title}
                </h3>
                <div className="w-4 h-[1px] bg-[#ccc] mx-auto group-hover:w-12 group-hover:bg-[#8B2E2E] transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 详情弹窗 (Modal) */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-[#F9F8F4] flex flex-col md:flex-row animate-in fade-in duration-500">
          <button 
            onClick={() => setSelectedItem(null)}
            className="absolute top-6 right-6 z-50 p-3 hover:bg-stone-200 rounded-full transition-colors group"
          >
            <X size={24} className="text-[#555] group-hover:rotate-90 transition-transform duration-300" />
          </button>

          {/* 左侧大图 */}
          <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#f0ede6] flex items-center justify-center p-8 md:p-16 relative overflow-hidden group">
             <div className="absolute inset-0 opacity-15 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')]"></div>
             <div className="absolute top-10 left-10 w-12 h-12 border-2 border-[#8B2E2E] opacity-20 rounded-sm"></div>
             
             <img 
               src={selectedItem.image} 
               alt={selectedItem.title} 
               className="max-w-full max-h-full object-contain shadow-2xl shadow-[#cbbba0] transform group-hover:scale-102 transition-transform duration-1000"
             />
          </div>

          {/* 右侧信息 */}
          <div className="w-full md:w-1/2 h-1/2 md:h-full overflow-y-auto p-8 md:p-20 flex flex-col justify-center bg-[#F9F8F4]">
            <div className="flex items-center gap-3 mb-4 animate-in slide-in-from-bottom-4 duration-700 delay-100">
               <span className="w-2 h-2 bg-[#8B2E2E] rounded-full"></span>
               <span className="text-[#8B2E2E] text-xs tracking-[0.2em] uppercase">{selectedItem.category} · {selectedItem.period}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-serif text-[#1a1a1a] mb-8 leading-snug animate-in slide-in-from-bottom-4 duration-700 delay-200">
              {selectedItem.title}
            </h2>
            
            <div className="w-16 h-[2px] bg-[#8B2E2E] mb-10 animate-in slide-in-from-left-4 duration-700 delay-300"></div>
            
            <p className="text-[#555] leading-loose text-lg mb-12 text-justify font-light animate-in slide-in-from-bottom-4 duration-700 delay-400">
              {selectedItem.desc}
            </p>

            <div className="flex gap-6 animate-in slide-in-from-bottom-4 duration-700 delay-500">
              <button className="flex-1 md:flex-none border border-[#1a1a1a] bg-[#1a1a1a] text-white px-10 py-4 text-sm tracking-[0.2em] hover:bg-[#8B2E2E] hover:border-[#8B2E2E] transition-all duration-300 shadow-lg shadow-stone-300">
                预约鉴赏
              </button>
              <button className="flex-1 md:flex-none border border-[#ccc] text-[#555] px-10 py-4 text-sm tracking-[0.2em] hover:border-[#1a1a1a] hover:text-[#1a1a1a] transition-all duration-300">
                收藏档案
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="py-16 text-center text-[#999] text-xs tracking-[0.2em] border-t border-[#e5e5e5] bg-[#F5F4F0]">
        <div className="w-6 h-6 border border-[#ccc] flex items-center justify-center mx-auto mb-6 rounded-sm text-[10px] font-serif">珍</div>
        <p>珍宝阁 HERITAGE GALLERY © 2026</p>
      </footer>
    </div>
  );
};

export default function GalleryClient({ products }) {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro ? (
        <IntroSequence onComplete={() => setShowIntro(false)} />
      ) : (
        <MainGallery initialItems={products} />
      )}
    </>
  );
}
