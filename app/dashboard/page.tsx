"use client";

import { useState } from "react";
import { useTheme } from "../components/ThemeProvider";

const navItems = [
  { icon: "dashboard", label: "개요", active: true },
  { icon: "receipt_long", label: "결제 내역", active: false },
  { icon: "description", label: "청구서 관리", active: false },
  { icon: "credit_card", label: "카드 및 계좌", active: false },
];

const settingItems = [
  { icon: "settings", label: "설정" },
  { icon: "help", label: "도움말" },
];

const summaryCards = [
  {
    icon: "monetization_on",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-[#137fec]",
    bgIcon: "account_balance_wallet",
    bgIconColor: "text-[#137fec]",
    label: "이번 달 총 지출",
    value: "₩1,250,000",
    badge: { text: "12%", icon: "trending_up", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30" },
    sub: "전월 대비 증가",
  },
  {
    icon: "event",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    bgIcon: "calendar_clock",
    bgIconColor: "text-indigo-500",
    label: "다가오는 결제",
    value: "3건",
    sub: null,
    nextItem: { name: "Adobe CC", date: "10/24" },
  },
  {
    icon: "autorenew",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    bgIcon: "subscriptions",
    bgIconColor: "text-emerald-500",
    label: "활성 구독",
    value: "8개",
    sub: "이번 달 신규 구독",
    subHighlight: "1개",
  },
];

const transactions = [
  {
    date: "2023.10.20",
    time: "14:30",
    name: "AWS Service",
    desc: "클라우드 인프라 비용",
    iconBg: "bg-orange-100 dark:bg-orange-900/30",
    iconColor: "text-orange-600 dark:text-orange-400",
    icon: "cloud",
    amount: "₩54,000",
    status: "completed",
    action: "download",
  },
  {
    date: "2023.10.18",
    time: "09:15",
    name: "Slack Pro",
    desc: "팀 메신저 구독",
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
    iconColor: "text-purple-600 dark:text-purple-400",
    icon: "forum",
    amount: "₩12,000",
    status: "pending",
    action: null,
  },
  {
    date: "2023.10.15",
    time: "18:42",
    name: "Market Kurly",
    desc: "사무실 간식 구매",
    iconBg: "bg-pink-100 dark:bg-pink-900/30",
    iconColor: "text-pink-600 dark:text-pink-400",
    icon: "shopping_cart",
    amount: null,
    originalAmount: "₩85,000",
    status: "refunded",
    action: "visibility",
  },
  {
    date: "2023.10.12",
    time: "11:20",
    name: "Adobe Creative Cloud",
    desc: "디자인 팀 라이선스",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600 dark:text-blue-400",
    icon: "brush",
    amount: "₩35,000",
    status: "completed",
    action: "download",
  },
  {
    date: "2023.10.10",
    time: "15:00",
    name: "Notion Team Plan",
    desc: "월간 정기 결제",
    iconBg: "bg-slate-100 dark:bg-slate-700",
    iconColor: "text-slate-600 dark:text-slate-300",
    icon: "edit_note",
    amount: "₩15,000",
    status: "completed",
    action: "download",
  },
];

const statusConfig = {
  completed: {
    label: "결제 완료",
    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  pending: {
    label: "대기 중",
    className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  refunded: {
    label: "환불됨",
    className: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
    dot: "bg-slate-500",
  },
};

export default function DashboardPage() {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = transactions.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex overflow-hidden bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-slate-100 font-sans">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`w-72 bg-white dark:bg-[#1a2632] border-r border-slate-200 dark:border-slate-800 flex-col h-screen sticky top-0 z-40 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0 fixed" : "-translate-x-full fixed lg:relative"
        }`}
      >
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#137fec] flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-2xl">payments</span>
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight text-slate-900 dark:text-white">
                PayManager
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Enterprise Solution
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-4 flex flex-col gap-1 overflow-y-auto">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                item.active
                  ? "bg-[#137fec]/10 text-[#137fec] dark:bg-[#137fec]/20 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}

          <div className="my-4 h-px bg-slate-200 dark:bg-slate-700 mx-3" />
          <p className="px-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
            설정
          </p>

          {settingItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white font-medium transition-colors"
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* User + Theme Toggle */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
            <span className="text-sm font-medium">
              {theme === "dark" ? "라이트 모드" : "다크 모드"}
            </span>
          </button>
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
            <div
              className="h-10 w-10 rounded-full border border-slate-200 dark:border-slate-700 bg-cover bg-center shrink-0"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAkC7wPcAM5dCjIL1Jbcyj1Hp_5lPwX1sdvn6OZ9H-S2ZwrmWT3KU7TpsaDe7QGgxB8QqrpXwsdrBtuE1qdSgVKDQQh02NJ7yhuFbYCCEzTvkVW2e6JDBGwO47urWiXV50dE1tg6svYlpSqbQB0vrvFI8ydAZZIwNm4JhnaE8bEfVrAj5-lPy4CWJ--Mvo-ZwiLlT09uVtRhdEyBkMb9BeIqKE0D5HlgM6xF2fYaTPqkYbWxqczU1VrLAqVRkbdg3jKsAionDNUtU3z')",
              }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">김민수</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                minsu.kim@company.com
              </p>
            </div>
            <span className="material-symbols-outlined text-slate-400">expand_more</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white dark:bg-[#1a2632] border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[#137fec] flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-lg">payments</span>
            </div>
            <span className="font-bold text-slate-900 dark:text-white">PayManager</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">
                {theme === "dark" ? "light_mode" : "dark_mode"}
              </span>
            </button>
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-400"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:px-12">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-1">
                  대시보드 개요
                </h2>
                <p className="text-slate-500 dark:text-slate-400">
                  이번 달 결제 현황 및 예정된 지출을 한눈에 확인하세요.
                </p>
              </div>
              <div className="flex gap-3">
                <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#1a2632] border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-lg">download</span>
                  <span>리포트 다운로드</span>
                </button>
                <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#137fec] hover:bg-blue-600 rounded-lg transition-colors shadow-sm shadow-blue-500/30">
                  <span className="material-symbols-outlined text-lg">add</span>
                  <span>새 결제 수단</span>
                </button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {summaryCards.map((card) => (
                <div
                  key={card.label}
                  className="bg-white dark:bg-[#1a2632] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group"
                >
                  <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${card.bgIconColor}`}>
                    <span className="material-symbols-outlined text-8xl">{card.bgIcon}</span>
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <div className={`p-2 ${card.iconBg} rounded-lg ${card.iconColor}`}>
                        <span className="material-symbols-outlined text-xl">{card.icon}</span>
                      </div>
                      <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {card.label}
                      </h3>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {card.value}
                      </span>
                    </div>
                    <div className="mt-2">
                      {card.badge && (
                        <div className="flex items-center text-sm">
                          <span className={`font-medium flex items-center px-1.5 py-0.5 rounded mr-2 ${card.badge.color}`}>
                            <span className="material-symbols-outlined text-base mr-0.5">{card.badge.icon}</span>
                            {card.badge.text}
                          </span>
                          <span className="text-slate-500 dark:text-slate-500">{card.sub}</span>
                        </div>
                      )}
                      {card.nextItem && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                          다음:{" "}
                          <span className="font-medium text-slate-900 dark:text-white">
                            {card.nextItem.name}
                          </span>{" "}
                          ({card.nextItem.date})
                        </p>
                      )}
                      {card.sub && !card.badge && (
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {card.sub}{" "}
                          <span className="font-medium text-slate-900 dark:text-white">
                            {card.subHighlight}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Transactions Table */}
            <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              {/* Table Header */}
              <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">최근 거래 내역</h3>
                <div className="flex gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-none">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">
                      search
                    </span>
                    <input
                      className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-[#137fec] text-slate-900 dark:text-white placeholder-slate-400 outline-none"
                      placeholder="검색..."
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors">
                    <span className="material-symbols-outlined">filter_list</span>
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                      <th className="px-6 py-4 min-w-[140px]">날짜</th>
                      <th className="px-6 py-4 min-w-[200px]">항목</th>
                      <th className="px-6 py-4 min-w-[120px]">금액</th>
                      <th className="px-6 py-4 min-w-[140px]">상태</th>
                      <th className="px-6 py-4 text-right min-w-[100px]">영수증</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {filtered.map((tx) => {
                      const status = statusConfig[tx.status as keyof typeof statusConfig];
                      return (
                        <tr
                          key={`${tx.date}-${tx.name}`}
                          className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                            {tx.date}
                            <span className="block text-xs text-slate-400 dark:text-slate-600 mt-0.5">
                              {tx.time}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full ${tx.iconBg} flex items-center justify-center ${tx.iconColor} shrink-0`}>
                                <span className="material-symbols-outlined text-lg">{tx.icon}</span>
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                  {tx.name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{tx.desc}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white">
                            {tx.amount ? (
                              tx.amount
                            ) : (
                              <>
                                <span className="line-through text-slate-400 mr-2 font-normal text-xs">
                                  {tx.originalAmount}
                                </span>
                                <span className="text-slate-500">₩0</span>
                              </>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.className}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                              {status.label}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            {tx.action ? (
                              <button className="text-slate-400 hover:text-[#137fec] transition-colors p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                                <span className="material-symbols-outlined">{tx.action}</span>
                              </button>
                            ) : (
                              <button className="text-slate-300 dark:text-slate-600 cursor-not-allowed p-1" disabled>
                                <span className="material-symbols-outlined">download</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-400 dark:text-slate-500 text-sm">
                          검색 결과가 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  총{" "}
                  <span className="font-medium text-slate-900 dark:text-white">52</span>개의 항목 중{" "}
                  <span className="font-medium text-slate-900 dark:text-white">1-5</span> 표시
                </p>
                <div className="flex gap-2">
                  <button
                    disabled
                    className="px-3 py-1 text-sm border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-slate-600 dark:text-slate-300"
                  >
                    이전
                  </button>
                  <button className="px-3 py-1 text-sm border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                    다음
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
