// 주식 포지션 타입
export interface StockPosition {
  stock: string;        // 주식 이름
  shares: number;       // 보유 수량
  returnRate: number;   // 수익률 (%)
}

// 인플루언서 타입
export interface Influencer {
  id: string;
  name: string;
  avatar: string;
  positions: StockPosition[];
  totalReturn: number;  // 총 수익률 (%)
  description?: string; // 간단한 소개
}

// 사용자 등록 폼 데이터 타입
export interface RegistrationFormData {
  name: string;
  email: string;
  phone: string;
  interest: "domestic" | "foreign" | "both" | "crypto"; // 관심 분야
  experience: "beginner" | "intermediate" | "advanced"; // 투자 경험
}

// 구글 시트 저장용 타입
export interface SheetRowData {
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  experience: string;
}
