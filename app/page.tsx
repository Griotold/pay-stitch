"use client";

import { useState } from "react";
import { useTheme } from "./components/ThemeProvider";

type PaymentMethod = "card" | "naver" | "kakao" | "bank";

const LogoIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path
      clipRule="evenodd"
      d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
);

const paymentMethods = [
  {
    id: "card" as PaymentMethod,
    label: "신용/체크카드",
    icon: <span className="material-symbols-outlined text-2xl">credit_card</span>,
    activeClass: "border-[#137fec] bg-blue-50 dark:bg-blue-950/30",
    activeIconClass: "text-[#137fec]",
    hoverClass: "hover:border-[#137fec]/50",
  },
  {
    id: "naver" as PaymentMethod,
    label: "네이버페이",
    icon: <span className="font-black text-xl">N</span>,
    activeClass: "border-[#03C75A] bg-green-50 dark:bg-green-950/30",
    activeIconClass: "text-[#03C75A]",
    hoverClass: "hover:border-[#03C75A]/50",
  },
  {
    id: "kakao" as PaymentMethod,
    label: "카카오페이",
    icon: <span className="font-black text-xl">K</span>,
    activeClass: "border-[#FEE500] bg-yellow-50 dark:bg-yellow-950/30",
    activeIconClass: "text-[#FEE500]",
    hoverClass: "hover:border-[#FEE500]/50",
  },
  {
    id: "bank" as PaymentMethod,
    label: "무통장입금",
    icon: <span className="material-symbols-outlined text-2xl">account_balance</span>,
    activeClass: "border-[#137fec] bg-blue-50 dark:bg-blue-950/30",
    activeIconClass: "text-[#137fec]",
    hoverClass: "hover:border-[#137fec]/50",
  },
];

const terms = [
  "[필수] 결제서비스 이용약관 동의",
  "[필수] 개인정보 수집 및 이용 동의",
  "[필수] 정기 결제 승인 동의",
];

const inputClass =
  "w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg py-3 px-4 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#137fec] focus:border-transparent outline-none transition-shadow";

export default function PaymentPage() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [termsAll, setTermsAll] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="text-[#137fec]">
                <LogoIcon />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                PayPlatform
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex gap-6">
                {["서비스 소개", "요금 안내", "고객센터"].map((item) => (
                  <a
                    key={item}
                    className="text-sm font-medium text-slate-600 hover:text-[#137fec] dark:text-slate-300 dark:hover:text-white transition-colors"
                    href="#"
                  >
                    {item}
                  </a>
                ))}
              </nav>
              <div className="flex items-center gap-4 border-l border-slate-200 dark:border-slate-700 pl-6">
                <a
                  className="text-sm font-medium text-slate-600 hover:text-[#137fec] dark:text-slate-300 dark:hover:text-white transition-colors"
                  href="#"
                >
                  로그인
                </a>
                <button className="bg-[#137fec] hover:bg-[#0f6ac6] text-white text-sm font-bold py-2 px-4 rounded-lg transition-all shadow-sm shadow-[#137fec]/20">
                  회원가입
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-all"
                  aria-label="테마 전환"
                >
                  <span className="material-symbols-outlined text-[22px]">
                    {theme === "dark" ? "light_mode" : "dark_mode"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
              결제하기
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              주문 내용을 확인하고 안전하게 결제를 완료하세요.
            </p>
          </div>

          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            {/* Left: Order Summary */}
            <div className="lg:col-span-5 mb-8 lg:mb-0 order-2 lg:order-1">
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden sticky top-24">
                <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#137fec]">shopping_bag</span>
                    주문 내역
                  </h2>
                </div>

                <div className="p-6 space-y-6">
                  {/* Product */}
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl bg-slate-100 dark:bg-slate-700 flex-shrink-0 overflow-hidden border border-slate-200 dark:border-slate-600">
                      <img
                        alt="프리미엄 멤버십"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1ZHRSnI4y8TlShw604Tn_h-8R4rE8etyg0XrgFNQc6nlwnY0jtiLWbYiIV4fLBNyU6KIzHyQpsFNEjwhBvu4YcpBnslVCYbg-Z67YcaVp0f1l670Kh5qjNuMkFmtB3cxtXlffMTzzt_03-HHF8qrsAI5wtuHqnvHvXayMXFyqjTTPF9H9winYfcwfgt0ZgOa74kvKkuHwjX9guP6oemJ2XlATHV_5Vxo1jITracvbpHM5jY3J_GPnyrK1AfGyiUu1uslqm5bud6Ur"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                        프리미엄 멤버십 (월간)
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                        모든 기능 무제한 이용, 우선 지원, 광고 제거
                      </p>
                      <div className="inline-flex items-center text-xs font-medium bg-[#137fec]/10 text-[#137fec] px-2 py-1 rounded">
                        <span className="material-symbols-outlined text-[14px] mr-1">autorenew</span>
                        매월 자동 갱신
                      </div>
                    </div>
                  </div>

                  <hr className="border-slate-100 dark:border-slate-700" />

                  {/* Pricing */}
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>상품 금액 (공급가액)</span>
                      <span className="font-medium">₩10,000</span>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>부가세 (VAT 10%)</span>
                      <span className="font-medium">₩1,000</span>
                    </div>
                    <div className="flex justify-between text-[#137fec] font-medium">
                      <span>첫 달 할인 프로모션</span>
                      <span>-₩0</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                    <div className="flex justify-between items-end">
                      <span className="text-base font-bold text-slate-900 dark:text-white">
                        총 결제 금액
                      </span>
                      <span className="text-3xl font-extrabold text-[#137fec]">₩11,000</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 space-y-1">
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">verified_user</span>
                    안전한 SSL 보안 결제가 적용됩니다.
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">help</span>
                    결제 관련 문의: help@payplatform.com
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Payment Form */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#137fec]">credit_card</span>
                  결제 수단 선택
                </h2>

                {/* Payment Method Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  {paymentMethods.map((method) => {
                    const isActive = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`border rounded-xl p-3 flex flex-col items-center justify-center gap-2 h-24 transition-all relative ${
                          isActive
                            ? method.activeClass
                            : `border-slate-200 dark:border-slate-600 dark:bg-slate-700/50 ${method.hoverClass}`
                        }`}
                      >
                        <span className={isActive ? method.activeIconClass : "text-slate-400"}>
                          {method.icon}
                        </span>
                        <span className="text-xs font-semibold">{method.label}</span>
                        {isActive && (
                          <span className="absolute top-2 right-2 text-[#137fec]">
                            <span className="material-symbols-outlined text-[18px]">check_circle</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Card Details */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      카드 번호
                    </label>
                    <div className="relative">
                      <input
                        className={`${inputClass} tracking-widest pr-24`}
                        placeholder="0000 0000 0000 0000"
                        type="text"
                      />
                      <div className="absolute right-3 top-3 flex gap-1">
                        <div className="h-6 w-10 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[10px] text-slate-500 font-bold">
                          VISA
                        </div>
                        <div className="h-6 w-10 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[10px] text-slate-500 font-bold">
                          MC
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        유효기간 (MM/YY)
                      </label>
                      <input
                        className={`${inputClass} text-center`}
                        placeholder="MM / YY"
                        type="text"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1">
                        CVC / CVV
                        <span
                          className="material-symbols-outlined text-slate-400 text-[16px] cursor-help"
                          title="카드 뒷면 서명란의 마지막 3자리 숫자"
                        >
                          help
                        </span>
                      </label>
                      <input
                        className={`${inputClass} text-center tracking-widest`}
                        maxLength={3}
                        placeholder="•••"
                        type="password"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        비밀번호 앞 2자리
                      </label>
                      <input
                        className={`${inputClass} text-center text-lg tracking-widest`}
                        maxLength={2}
                        placeholder="••"
                        type="password"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        생년월일 (6자리)
                      </label>
                      <input
                        className={`${inputClass} text-center tracking-widest`}
                        maxLength={6}
                        placeholder="YYMMDD"
                        type="text"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      할부 선택
                    </label>
                    <div className="relative">
                      <select className={`${inputClass} appearance-none cursor-pointer`}>
                        <option>일시불</option>
                        <option>2개월 (무이자)</option>
                        <option>3개월 (무이자)</option>
                        <option>6개월</option>
                        <option>12개월</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                        <span className="material-symbols-outlined">expand_more</span>
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="my-8 border-slate-200 dark:border-slate-700" />

                {/* Terms */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <input
                      className="w-5 h-5 rounded border-slate-300 text-[#137fec] focus:ring-[#137fec]"
                      id="terms_all"
                      type="checkbox"
                      checked={termsAll}
                      onChange={(e) => setTermsAll(e.target.checked)}
                    />
                    <label
                      className="font-bold text-slate-900 dark:text-white cursor-pointer select-none"
                      htmlFor="terms_all"
                    >
                      전체 약관 동의
                    </label>
                  </div>
                  <div className="pl-8 space-y-2">
                    {terms.map((term) => (
                      <div key={term} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-green-500 text-[18px]">
                            check_small
                          </span>
                          <span className="text-slate-600 dark:text-slate-400">{term}</span>
                        </div>
                        <a className="text-xs text-slate-400 underline hover:text-[#137fec]" href="#">
                          보기
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button className="w-full bg-[#137fec] hover:bg-[#0f6ac6] text-white rounded-xl py-4 font-bold text-lg shadow-lg shadow-[#137fec]/30 active:scale-[0.99] transition-all flex items-center justify-center gap-2 group">
                  <span className="material-symbols-outlined group-hover:animate-pulse">lock</span>
                  11,000원 결제하기
                </button>
                <p className="text-center text-xs text-slate-400 mt-4">
                  위 상품의 구매조건 및 결제대행 서비스 이용약관을 확인하였으며 이에 동의합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            © 2024 PayPlatform Inc. All rights reserved.
          </div>
          <div className="flex gap-6">
            {["이용약관", "개인정보처리방침", "사업자정보확인"].map((item) => (
              <a
                key={item}
                className="text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                href="#"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
