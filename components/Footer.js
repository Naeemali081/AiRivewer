import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      padding: '60px 0 30px',
      borderTop: '1px solid var(--border)',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          <div>
            <h3 style={{ marginBottom: '20px' }}>AI<span className="gradient-text">Reviewer</span></h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              Premium AI tools and SaaS reviews for the US/UK market. Helping you stay ahead in the AI revolution.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <li><Link href="/">Top 10 AI Tools</Link></li>
              <li><Link href="/">Productivity SaaS</Link></li>
              <li><Link href="/">Marketing Tools</Link></li>
              <li><Link href="/">Developer Tools</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '20px' }}>Company</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '20px' }}>Newsletter</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '15px' }}>
              Get the latest AI reviews delivered to your inbox.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="email" placeholder="Email address" style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border)',
                padding: '10px 15px',
                borderRadius: '5px',
                color: 'white',
                flex: 1
              }} />
              <button style={{
                background: 'var(--accent)',
                color: 'var(--bg-primary)',
                padding: '10px 20px',
                borderRadius: '5px',
                fontWeight: '600'
              }}>Join</button>
            </div>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '30px',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '12px'
        }}>
          &copy; {new Date().getFullYear()} AIReviewer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
