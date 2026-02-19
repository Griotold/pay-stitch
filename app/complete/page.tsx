"use client";

import { useTheme } from "../components/ThemeProvider";

const receiptDetails = [
  { label: "주문번호", value: "20231024-0001", mono: true },
  { label: "상품명", value: "프리미엄 멤버십 (월간)" },
  { label: "결제수단", value: "신한카드 (1234-****)", icon: "credit_card" },
  { label: "결제일시", value: "2023.10.24 14:30:45" },
];

export default function CompletePage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="bg-[#f6f8f6] dark:bg-[#102216] text-[#111813] dark:text-[#f0f4f2] font-sans antialiased min-h-screen flex flex-col transition-colors duration-200">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-[#dbe6df] dark:border-[#2a4234] bg-white dark:bg-[#182e1e] print:hidden">
        <div className="px-4 md:px-10 py-3 flex items-center justify-between mx-auto max-w-7xl">
          <div className="flex items-center gap-4">
            <div className="text-[#13ec5b]">
              <span className="material-symbols-outlined text-3xl">payments</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">PayPlatform</h2>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-6">
              {["대시보드", "결제 관리", "정기구독", "설정"].map((item) => (
                <a key={item} className="text-sm font-medium hover:text-[#13ec5b] transition-colors" href="#">
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-[#61896f] dark:text-[#8cae9a] hover:text-[#111813] dark:hover:text-[#f0f4f2] hover:bg-[#dbe6df]/50 dark:hover:bg-[#2a4234]/50 transition-all"
                aria-label="테마 전환"
              >
                <span className="material-symbols-outlined text-[22px]">
                  {theme === "dark" ? "light_mode" : "dark_mode"}
                </span>
              </button>
              <div
                className="w-10 h-10 rounded-full bg-[#dbe6df] dark:bg-[#2a4234] overflow-hidden bg-cover bg-center border border-[#dbe6df] dark:border-[#2a4234]"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA0WQUKbH0kOf-UhuPaUnX1Rv5Wu9UJcOZ1yovD_gYpkf8Jxgy7mAdIlVuocVkTCrK9aKpcSkfdi4yN2LhJVI6BsMBA9qg5dn3n6TfaGYuV50o2Ej_1e9HbVrAX88UiT88PtSkmc-kgNi83pf0s11pqtxDA_ffT2W2u1wE9dPzay_l_Akbxjp8KuP1ewyL3BsAVC0wtpcrBMGBQrlRfHbuoM5dbkGnWEEVPHG3jFv-TBMJ3DJvhE487bmq6fBgGu03Lks104IIEOKBn')",
                }}
              />
            </div>
          </div>
          <button className="md:hidden p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 py-12 md:py-20">
        <div className="w-full max-w-2xl flex flex-col gap-8">
          {/* Success Header */}
          <div className="flex flex-col items-center text-center gap-6">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#13ec5b]/20 dark:bg-[#13ec5b]/10 flex items-center justify-center text-[#13ec5b] ring-8 ring-[#13ec5b]/5">
              <span className="material-symbols-outlined text-5xl md:text-6xl font-bold">check_circle</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                결제가 완료되었습니다!
              </h1>
              <p className="text-[#61896f] dark:text-[#8cae9a] text-base md:text-lg max-w-md mx-auto">
                고객님의 주문이 정상적으로 처리되었습니다.
                <br className="hidden sm:block" />
                아래에서 결제 상세 내역을 확인하실 수 있습니다.
              </p>
            </div>
          </div>

          {/* Receipt Card */}
          <div className="bg-white dark:bg-[#182e1e] rounded-xl shadow-lg border border-[#dbe6df] dark:border-[#2a4234] overflow-hidden mt-4">
            {/* Card Header */}
            <div className="bg-[#13ec5b]/10 dark:bg-[#13ec5b]/5 px-6 py-4 border-b border-[#dbe6df] dark:border-[#2a4234] flex justify-between items-center">
              <span className="text-sm font-medium text-[#61896f] dark:text-[#8cae9a] uppercase tracking-wider">
                Receipt
              </span>
              <button
                onClick={() => window.print()}
                className="text-[#61896f] dark:text-[#8cae9a] hover:text-[#13ec5b] transition-colors print:hidden"
                title="영수증 인쇄"
              >
                <span className="material-symbols-outlined text-xl">print</span>
              </button>
            </div>

            {/* Card Body */}
            <div className="p-6 md:p-8 space-y-6">
              {/* Amount */}
              <div className="flex flex-col items-center justify-center py-4 border-b border-dashed border-[#dbe6df] dark:border-[#2a4234]">
                <span className="text-sm text-[#61896f] dark:text-[#8cae9a] mb-1">총 결제 금액</span>
                <span className="text-3xl md:text-4xl font-black text-[#13ec5b] tracking-tight">
                  29,900원
                </span>
              </div>

              {/* Details */}
              <div className="grid gap-4 text-sm md:text-base">
                {receiptDetails.map((item) => (
                  <div key={item.label} className="flex justify-between items-start">
                    <span className="text-[#61896f] dark:text-[#8cae9a] min-w-[100px]">{item.label}</span>
                    <div className="flex items-center gap-2 justify-end">
                      <span
                        className={`font-medium text-right text-[#111813] dark:text-[#f0f4f2] ${
                          item.mono ? "font-mono select-all" : ""
                        }`}
                      >
                        {item.value}
                      </span>
                      {item.icon && (
                        <span className="material-symbols-outlined text-lg text-[#61896f] dark:text-[#8cae9a]">
                          {item.icon}
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                {/* Status */}
                <div className="flex justify-between items-start">
                  <span className="text-[#61896f] dark:text-[#8cae9a] min-w-[100px]">상태</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                    승인완료
                  </span>
                </div>
              </div>
            </div>

            {/* Torn-edge decoration */}
            <div className="h-3 bg-[#f6f8f6] dark:bg-[#102216] border-t border-dashed border-[#dbe6df] dark:border-[#2a4234]" />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto mt-4 print:hidden">
            <button className="flex-1 h-12 px-6 rounded-lg bg-[#13ec5b] hover:opacity-90 active:scale-[0.98] transition-all text-[#102216] font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-[#13ec5b]/20">
              <span className="material-symbols-outlined">receipt_long</span>
              결제 내역 보기
            </button>
            <a
              href="/"
              className="flex-1 h-12 px-6 rounded-lg border border-[#dbe6df] dark:border-[#2a4234] bg-white dark:bg-[#182e1e] hover:bg-[#f6f8f6] dark:hover:bg-[#182e1e]/80 active:scale-[0.98] transition-all text-[#111813] dark:text-[#f0f4f2] font-bold text-base flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">home</span>
              홈으로 이동
            </a>
          </div>

          {/* Help */}
          <p className="text-center text-sm text-[#61896f] dark:text-[#8cae9a] print:hidden">
            결제 관련 문의사항은{" "}
            <a className="text-[#13ec5b] hover:underline font-medium" href="#">
              고객센터
            </a>
            로 문의해주세요.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#182e1e] border-t border-[#dbe6df] dark:border-[#2a4234] py-10 mt-auto print:hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-[#61896f] dark:text-[#8cae9a] mb-2">
              © 2023 PayPlatform. All rights reserved.
            </p>
            <div className="flex gap-4 justify-center md:justify-start text-xs text-[#61896f] dark:text-[#8cae9a]">
              <a className="hover:text-[#13ec5b]" href="#">이용약관</a>
              <a className="hover:text-[#13ec5b]" href="#">개인정보처리방침</a>
            </div>
          </div>
          <div className="flex gap-4">
            <a className="text-[#61896f] dark:text-[#8cae9a] hover:text-[#13ec5b] transition-colors" href="#">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd" />
              </svg>
            </a>
            <a className="text-[#61896f] dark:text-[#8cae9a] hover:text-[#13ec5b] transition-colors" href="#">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
