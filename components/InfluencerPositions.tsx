import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TrendingUp, Wallet } from "lucide-react";
import { influencers } from "@/data/influencer-positions";

export function InfluencerPositions() {
  return (
    <section id="positions" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gold-primary">검증된 투자자</span>의
            <br className="md:hidden" /> 실시간 포트폴리오
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            성공한 투자자들의 실제 포지션을 확인하고 투자 인사이트를 얻으세요
          </p>
        </div>

        {/* 인플루언서 카드 그리드 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {influencers.map((influencer) => (
            <Card
              key={influencer.id}
              className="bg-surface border-border hover:border-gold-primary/50 transition-all duration-300 group"
            >
              <CardHeader className="space-y-4">
                {/* 프로필 */}
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-gold-primary/20 group-hover:ring-gold-primary/50 transition-all">
                    <Image
                      src={influencer.avatar}
                      alt={influencer.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">
                      {influencer.name}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {influencer.description}
                    </p>
                  </div>
                </div>

                {/* 총 수익률 */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-gold-primary/5 border border-gold-primary/20">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-gold-primary" />
                    <span className="text-sm text-text-secondary">총 수익률</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-gold-primary" />
                    <span className="text-xl font-bold text-gold-primary">
                      +{influencer.totalReturn}%
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="text-sm font-semibold text-text-secondary mb-2">
                  보유 포지션
                </div>
                {influencer.positions.map((position, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-gold-primary/30 transition-all"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-text-primary">
                        {position.stock}
                      </div>
                    </div>
                    <div
                      className={`text-sm font-semibold ${
                        position.returnRate >= 0
                          ? "text-gold-primary"
                          : "text-red-500"
                      }`}
                    >
                      {position.returnRate >= 0 ? "+" : ""}
                      {position.returnRate}%
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
