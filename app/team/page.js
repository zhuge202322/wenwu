"use client";
import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function TeamPage() {
  const teamMembers = [
    {
      name: "吴戴基",
      title: "副董事长",
      desc: "资深文化产业投资人，拥有丰富的跨国企业管理经验。致力于推动中国传统文化的国际化传播与商业化运作。",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "刘志远",
      title: "股东",
      desc: "著名艺术品收藏家，对明清瓷器有极深的研究。多次参与国内外大型拍卖会，为集团引进了众多国宝级藏品。",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "应金鸿",
      title: "总经理",
      desc: "拥有二十余年旅游与酒店管理经验。主导了保利永安旗下多个文化旅游项目的开发与运营，擅长将文化资源转化为旅游体验。",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "马保平",
      title: "公司顾问",
      desc: "文化界资深专家，曾任职于多个国家级文化机构。为集团的发展战略提供宏观指导与学术支持。",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#2C2A29] font-serif selection:bg-[#8B2E2E] selection:text-white pb-20">
      {/* 顶部极简导航 */}
      <NavBar />

      {/* Header */}
      <header className="pt-32 md:pt-48 pb-16 md:pb-20 px-6 md:px-8 max-w-5xl mx-auto text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <span className="inline-block text-[#8B2E2E] text-[10px] tracking-[0.6em] mb-4 md:mb-6 uppercase border-b border-[#8B2E2E]/30 pb-2">Leadership Team</span>
        <h1 className="text-4xl md:text-6xl font-light tracking-[0.2em] text-[#1a1a1a] mb-8 md:mb-12 relative inline-block">
          <span className="relative z-10">领 导 团 队</span>
        </h1>
        <p className="text-[#666] max-w-2xl mx-auto leading-loose text-sm md:text-lg font-light tracking-wide px-4">
          以远见卓识，引领文化传承与创新。
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 space-y-32">
        {/* 创始人部分 */}
        <section className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 relative group animate-in fade-in slide-in-from-left-8 duration-1000">
                <div className="absolute inset-4 border border-[#8B2E2E]/20 z-20 pointer-events-none translate-x-4 translate-y-4 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                <div className="relative aspect-[3/4] overflow-hidden bg-[#f0ede6] shadow-xl">
                    <img 
                        src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop" 
                        alt="阮永虎" 
                        className="w-full h-full object-cover filter sepia-[0.1] contrast-[0.95] transition-transform duration-1000 group-hover:scale-105"
                    />
                </div>
            </div>

            <div className="w-full md:w-1/2 space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-[#8B2E2E]"></span>
                  <span className="text-[#8B2E2E] tracking-[0.2em] text-sm font-bold">创始人 · FOUNDER</span>
                </div>
                <div>
                    <h2 className="text-4xl leading-relaxed text-[#1a1a1a] mb-2">阮永虎</h2>
                    <span className="text-[#8B2E2E] tracking-widest text-sm">董事长 / Chairman</span>
                </div>
                
                <div className="text-[#666] leading-loose text-justify space-y-4 text-lg font-light">
                   <p>
                     阮永虎，1965年3月出生于中国安徽省合肥市。自幼聪慧勤学，对中华传统文化和艺术表现出浓厚兴趣。1979年，14岁的阮永虎怀揣对古代书画的热爱，前往北京，开始在故宫博物院深造，师从著名文物鉴定专家杨新教授。长达八年的沉浸式学习与实践，使他具备了独到的艺术品鉴与策划能力。
                   </p>
                   <p>
                     1997年10月，阮永虎与马保平、李楠等文化界同仁携手，共同创办中国保利文化艺术品有限公司，即为今日中国保利文化集团的前身。深度参与了诸多重大文化项目的策划与执行，包括举世瞩目的“圆明园十二生肖兽首回归”行动。
                   </p>
                   <p>
                     2004年，阮永虎赴澳门创办保利永安旅游投资有限公司，拓展文化与旅游产业的融合之路。公司自成立以来，致力于打造具有国际视野的综合性文化投资平台。
                   </p>
                </div>
            </div>
        </section>

        {/* 团队成员网格 */}
        <section className="py-20 border-t border-[#e5e5e5]/50">
            <div className="text-center mb-20">
                <span className="text-[#8B2E2E] tracking-[0.2em] text-sm block mb-4">CORE TEAM</span>
                <h2 className="text-3xl tracking-[0.2em]">核心管理团队</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamMembers.map((member, index) => (
                    <div key={index} className="group bg-white border border-[#e5e5e5] hover:border-[#8B2E2E] transition-all duration-500 overflow-hidden rounded-sm hover:shadow-xl">
                        <div className="aspect-[3/4] overflow-hidden bg-[#f0ede6]">
                            <img 
                                src={member.image} 
                                alt={member.name} 
                                className="w-full h-full object-cover filter sepia-[0.1] transition-transform duration-1000 group-hover:scale-110"
                            />
                        </div>
                        <div className="p-8 text-center space-y-4">
                            <div>
                                <h3 className="text-xl font-bold text-[#1a1a1a] mb-1">{member.name}</h3>
                                <p className="text-[#8B2E2E] text-xs tracking-widest uppercase">{member.title}</p>
                            </div>
                            <div className="w-8 h-[1px] bg-[#e5e5e5] mx-auto group-hover:bg-[#8B2E2E] group-hover:w-16 transition-all duration-500"></div>
                            <p className="text-[#666] text-sm leading-relaxed text-justify font-light">
                                {member.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
