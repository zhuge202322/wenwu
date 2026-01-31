"use client";

import React from 'react';
import { ChevronRight, Award, History, Scroll, Users } from 'lucide-react';
import Link from 'next/link';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

/* 
  关于我们页面 - 保持与主页一致的新中式雅致风格
*/

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#2C2A29] font-serif selection:bg-[#8B2E2E] selection:text-white pb-20">
      {/* 顶部极简导航 - 复用主页样式 */}
      <NavBar />

      {/* Hero Header */}
      <header className="pt-32 md:pt-48 pb-16 md:pb-20 px-6 md:px-8 max-w-5xl mx-auto text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <span className="inline-block text-[#8B2E2E] text-[10px] tracking-[0.6em] mb-4 md:mb-6 uppercase border-b border-[#8B2E2E]/30 pb-2">About Poly Foreverwell</span>
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-[0.2em] text-[#1a1a1a] mb-8 md:mb-12 relative inline-block">
          <span className="relative z-10">文 化 引 领</span>
          <div className="absolute -top-6 -left-8 w-16 h-16 md:w-20 md:h-20 bg-[#8B2E2E]/5 rounded-full -z-0"></div>
        </h1>
        
        <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-[#8B2E2E] to-transparent mx-auto opacity-30 mb-8 md:mb-12"></div>
        
        <p className="text-[#555] max-w-3xl mx-auto leading-loose text-sm md:text-lg font-light tracking-wide text-justify md:text-center px-4">
          保利永安旅游投资有限公司，致力于在文化旅游投资领域开拓创新。<br className="hidden md:block" />
          以文化为核心，以金融为纽带，打造亚太地区文化旅游与艺术金融融合发展的新高地。
        </p>
      </header>

      {/* 主要内容区 */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 space-y-32">
        
        {/* 第一部分：集团介绍 */}
        <section className="flex flex-col md:flex-row gap-16 items-start">
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute inset-4 border border-[#8B2E2E]/20 z-20 pointer-events-none translate-x-4 translate-y-4 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2"></div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#f0ede6]">
              <img 
                src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=1200&auto=format&fit=crop" 
                alt="Poly Foreverwell" 
                className="w-full h-full object-cover filter sepia-[0.2] transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#8B2E2E]/10 mix-blend-multiply"></div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 space-y-8">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#8B2E2E]"></span>
              <span className="text-[#8B2E2E] tracking-[0.2em] text-sm font-bold">集团 · GROUP</span>
            </div>
            <h2 className="text-3xl md:text-4xl leading-relaxed text-[#1a1a1a]">
              澳门保利永安<br/>
              旅游投资有限公司
            </h2>
            <div className="text-[#666] leading-loose text-justify space-y-4">
              <p>
                澳门保利永安旅游投资有限公司（POLY FOREVERWELL TOURS AND INVESTMENT COMPANY LIMITED）自2004年成立以来，致力于在文化旅游投资领域中开拓创新，成为行业的引领者。作为一家综合型企业，保利永安旗下拥有保利永安博物馆有限公司、保利永安拍卖行有限公司及保利典当行有限公司等。
              </p>
              <p>
                公司不仅涉猎了艺术品运营、博物馆管理、房地产开发及金融创新，还秉持着“文化引领、产业融合”的发展理念，深耕澳门本地市场，努力推动本地区文化艺术的国际化发展。
              </p>
              <p>
                此外，公司在艺术金融和数字资产应用方面的积极布局，探索了品牌价值与金融工具的深度融合。这种创新思维为澳门的文化产业提供了新的商业模式，推动了以文化为核心的多元经济发展。
              </p>
            </div>
            
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['保利永安博物馆有限公司', '保利永安拍卖行有限公司', '保利典当行有限公司'].map((sub, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-[#555]">
                        <span className="w-1.5 h-1.5 bg-[#8B2E2E] rounded-full"></span>
                        {sub}
                    </div>
                ))}
            </div>
          </div>
        </section>

        {/* 第二部分：创始人与团队 - 简化版链接 */}
        <section className="py-20 border-t border-[#e5e5e5]/50">
           <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="w-full md:w-1/2 space-y-8">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-[#8B2E2E]"></span>
                  <span className="text-[#8B2E2E] tracking-[0.2em] text-sm font-bold">创始人 · FOUNDER</span>
                </div>
                <h2 className="text-3xl leading-relaxed text-[#1a1a1a]">
                  阮永虎 先生
                </h2>
                <div className="text-[#666] leading-loose text-justify space-y-4 line-clamp-4">
                   <p>
                     阮永虎，1965年3月出生于中国安徽省合肥市。自幼聪慧勤学，对中华传统文化和艺术表现出浓厚兴趣。1979年，14岁的阮永虎怀揣对古代书画的热爱，前往北京，开始在故宫博物院深造...
                   </p>
                </div>
                
                <Link href="/team" className="inline-block border border-[#1a1a1a] px-8 py-3 text-sm tracking-[0.2em] hover:bg-[#8B2E2E] hover:border-[#8B2E2E] hover:text-white transition-all duration-300">
                    查看完整团队介绍
                </Link>
              </div>

              <div className="w-full md:w-1/2 relative">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#eaddcf] shadow-xl">
                    <img 
                        src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop" 
                        alt="Founder" 
                        className="w-full h-full object-cover filter sepia-[0.3] contrast-[0.9]"
                    />
                </div>
              </div>
           </div>
        </section>

        {/* 第三部分：业务板块布局 */}
        <section className="py-20 border-t border-b border-[#e5e5e5]/50">
          <div className="text-center mb-16">
            <span className="text-[#8B2E2E] tracking-[0.2em] text-sm block mb-4">BUSINESS LAYOUT</span>
            <h2 className="text-3xl tracking-[0.2em]">集团业务板块</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Scroll, title: "发展现状", desc: "汇聚顶级藏品 / 稀缺拍卖资源 / 国际展览" },
              { icon: Users, title: "业务布局", desc: "全球博物馆 / 综合文化艺术产业" },
              { icon: Award, title: "独特优势", desc: "文化+金融+拍卖 / 汇展+联营+交易 / 艺术品交易确权" },
              { icon: History, title: "数字化", desc: "数字货币 / 艺术品数字化 / 资产数字化证券交易平台" }
            ].map((item, index) => (
              <div key={index} className="group p-8 bg-white border border-[#e5e5e5] hover:border-[#8B2E2E] hover:shadow-lg transition-all duration-500 rounded-sm">
                <div className="w-12 h-12 mb-6 bg-[#8B2E2E]/5 rounded-full flex items-center justify-center text-[#8B2E2E] group-hover:bg-[#8B2E2E] group-hover:text-white transition-all duration-500">
                  <item.icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg mb-4 tracking-[0.1em] font-bold text-[#1a1a1a]">{item.title}</h3>
                <p className="text-[#666] leading-loose text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 第四部分：馆藏与鉴定 */}
        <section className="flex flex-col md:flex-row gap-16 items-start">
            <div className="w-full md:w-1/2 space-y-8">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-[#8B2E2E]"></span>
                  <span className="text-[#8B2E2E] tracking-[0.2em] text-sm font-bold">珍藏 · COLLECTIONS</span>
                </div>
                <h2 className="text-3xl leading-relaxed text-[#1a1a1a]">
                  保利永安博物馆<br/>
                  馆藏臻品
                </h2>
                <div className="grid grid-cols-2 gap-4">
                    {['明清宫廷家具', '各朝代名画', '佛像（明清/宋元）', '古玉'].map((item, i) => (
                        <div key={i} className="p-4 bg-[#f9f8f4] border border-[#e5e5e5] text-center hover:bg-[#8B2E2E] hover:text-white transition-colors cursor-default">
                            <span className="tracking-widest">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full md:w-1/2 bg-[#1a1a1a] text-[#e5e5e5] p-10 md:p-16 relative overflow-hidden rounded-sm">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B2E2E] opacity-10 rounded-full blur-3xl"></div>
                <h3 className="text-2xl font-serif mb-6 tracking-widest text-white">鉴定证书查询</h3>
                <p className="text-gray-400 mb-8 leading-relaxed font-light">
                    根据鉴定证书编号与密码，即可访问专属界面，获取鉴定证书电子档、藏品详细图片及内容介绍。
                </p>
                
                <div className="space-y-4">
                    <input type="text" placeholder="输入证书编号" className="w-full bg-white/5 border border-white/10 p-3 text-sm tracking-wide focus:outline-none focus:border-[#8B2E2E] transition-colors text-white placeholder-gray-600"/>
                    <Link href="/verify" className="block w-full text-center bg-[#8B2E2E] text-white py-3 tracking-[0.2em] text-sm hover:bg-[#a63a3a] transition-colors">
                        立即查询
                    </Link>
                </div>
            </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
