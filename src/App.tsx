import './App.css'

function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="logo">
          <span className="logo-text">PCFILTER</span>
        </div>
        <nav className="nav">
          <a href="#" className="nav-link active">PCFILTER 다운로드</a>
          <a href="#" className="nav-link">설치 매뉴얼</a>
        </nav>
      </header>

      <main className="main">
        <section className="hero">
          <div className="hero-content">
            <h2 className="hero-subtitle">엔드포인트 개인정보보호를 위한 최선의 선택</h2>
            <h1 className="hero-title">PCFILTER 다운로드</h1>
            <p className="hero-description">
              PCFILTER는 엔드포인트를 위한 선도적인 개인정보보호 솔루션으로,<br />
              기업 및 기관에 강력한 보안과 개인정보보호 컴플라이언스를 제공합니다.
            </p>
          </div>
        </section>

        <section className="download-section">
          <div className="download-card">
            <div className="download-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </div>
            <button className="download-button">
              Windows 설치 파일 다운로드
            </button>
            <p className="download-trouble">
              다운로드가 안 되시나요? <a href="#">여기</a>를 클릭하세요.
            </p>
          </div>
        </section>

        <section className="features">
          <h2 className="features-title">PCFILTER로 무엇을 할 수 있나요?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <h3 className="feature-name">개인정보 검사</h3>
              <p className="feature-desc">
                PC 및 공유 폴더 내의 민감 정보를 자동으로 탐지하고 체계적으로 관리합니다.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h3 className="feature-name">개인정보 조치</h3>
              <p className="feature-desc">
                암호화, 삭제 및 강력한 접근 제어 기능을 통해 중요 정보를 안전하게 보호합니다.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="feature-name">실시간 감시</h3>
              <p className="feature-desc">
                다양한 경로를 통한 개인정보 유출을 실시간으로 감시하고 미연에 차단합니다.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="copyright">&copy; JIRANDATA. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
