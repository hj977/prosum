import { Influencer } from "@/lib/types";

export const influencers: Influencer[] = [
  {
    id: "1",
    name: "김투자",
    avatar: "/avatars/avatar1.svg",
    description: "10년차 가치투자 전문가",
    totalReturn: 24.5,
    positions: [
      { stock: "삼성전자", shares: 150, returnRate: 18.3 },
      { stock: "NAVER", shares: 80, returnRate: 32.1 },
      { stock: "카카오", shares: 120, returnRate: 15.7 },
    ],
  },
  {
    id: "2",
    name: "박자산",
    avatar: "/avatars/avatar2.svg",
    description: "해외주식 포트폴리오 전문",
    totalReturn: 31.2,
    positions: [
      { stock: "AAPL (애플)", shares: 50, returnRate: 28.4 },
      { stock: "TSLA (테슬라)", shares: 30, returnRate: 42.6 },
      { stock: "NVDA (엔비디아)", shares: 25, returnRate: 51.3 },
    ],
  },
  {
    id: "3",
    name: "이수익",
    avatar: "/avatars/avatar3.svg",
    description: "배당주 중심의 안정적 투자",
    totalReturn: 16.8,
    positions: [
      { stock: "SK텔레콤", shares: 100, returnRate: 12.5 },
      { stock: "KT&G", shares: 90, returnRate: 19.2 },
      { stock: "한국전력", shares: 200, returnRate: 8.1 },
    ],
  },
];
