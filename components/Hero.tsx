"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";

export function Hero() {
  const scrollToRegistration = () => {
    const registrationSection = document.getElementById("registration");
    registrationSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* 배경 그라데이션 효과 */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background"></div>

      {/* 금색 빛 효과 */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-primary/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* 배지 */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-gold-primary/20">
          <TrendingUp className="w-4 h-4 text-gold-primary" />
          <span className="text-sm text-text-secondary">
            검증된 투자 전략으로 성공 확률을 높이세요
          </span>
        </div>

        {/* 메인 헤드라인 */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          <span className="text-text-primary">검증된 투자 전략,</span>
          <br />
          <span className="text-gold-primary">지금 시작하세요</span>
        </h1>

        {/* 서브 헤드라인 */}
        <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
          성공한 투자자들의 실제 포트폴리오를 확인하고,
          <br />
          <span className="text-text-primary">데이터 기반의 투자 인사이트</span>를 얻으세요
        </p>

        {/* CTA 버튼들 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button
            size="lg"
            onClick={scrollToRegistration}
            className="bg-gold-primary hover:bg-gold-dark text-background font-semibold px-8 py-6 text-lg group"
          >
            무료로 시작하기
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              const positionsSection = document.getElementById("positions");
              positionsSection?.scrollIntoView({ behavior: "smooth" });
            }}
            className="border-gold-primary/30 text-gold-primary hover:bg-gold-primary/10 px-8 py-6 text-lg"
          >
            포트폴리오 보기
          </Button>
        </div>

        {/* 통계 */}
        <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-primary">3+</div>
            <div className="text-sm text-text-secondary mt-1">검증된 투자자</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-primary">24%</div>
            <div className="text-sm text-text-secondary mt-1">평균 수익률</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-primary">100%</div>
            <div className="text-sm text-text-secondary mt-1">투명한 공개</div>
          </div>
        </div>
      </div>
    </section>
  );
}
