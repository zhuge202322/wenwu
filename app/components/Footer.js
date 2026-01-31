import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-32 py-16 px-6 border-t border-[#e5e5e5] bg-[#F5F4F0] text-center md:text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4">
              <div className="w-8 h-8 border border-[#ccc] flex items-center justify-center rounded-sm text-xs font-serif mx-auto md:mx-0">珍</div>
              <p className="text-xs tracking-[0.2em] text-[#999]">保利永安 POLY FOREVERWELL</p>
          </div>
          
          <div className="text-sm text-[#666] space-y-2 font-light tracking-wide">
              <p>地址：中国澳门特别行政区北京街174号广发商业中心4楼A座</p>
              <p>电话：（+86）15118806827</p>
              <p className="text-xs text-[#999] mt-4">© 2026 保利永安旅游投资有限公司 版权所有</p>
          </div>
      </div>
    </footer>
  );
}
