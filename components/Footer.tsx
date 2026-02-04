export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* 회사 정보 */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gold-primary">Prosum</h3>
            <p className="text-sm text-text-secondary">
              검증된 투자 전략으로
              <br />
              당신의 재무 목표를 달성하세요
            </p>
          </div>

          {/* 링크 */}
          <div className="space-y-4">
            <h4 className="font-semibold text-text-primary">서비스</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#positions" className="hover:text-gold-primary transition-colors">
                  투자자 포트폴리오
                </a>
              </li>
              <li>
                <a href="#registration" className="hover:text-gold-primary transition-colors">
                  무료 시작하기
                </a>
              </li>
            </ul>
          </div>

          {/* 연락처 */}
          <div className="space-y-4">
            <h4 className="font-semibold text-text-primary">문의</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="mailto:contact@prosum.com" className="hover:text-gold-primary transition-colors">
                  contact@prosum.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 하단 */}
        <div className="pt-8 border-t border-border text-center text-sm text-text-secondary">
          <p>© {currentYear} Prosum. All rights reserved.</p>
          <p className="mt-2">
            투자는 원금 손실의 위험이 있습니다. 신중하게 결정하세요.
          </p>
        </div>
      </div>
    </footer>
  );
}
