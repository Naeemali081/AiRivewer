import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="glass" style={{
      height: 'var(--nav-height)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid var(--border)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        <Link href="/" style={{ fontSize: '20px', fontWeight: 'bold', minWidth: 'fit-content' }}>
          AI<span className="gradient-text">Reviewer</span>
        </Link>
        
        <div className="nav-links" style={{ 
          display: 'flex', 
          gap: '20px',
          fontSize: '14px'
        }}>
          <Link href="/#reviews" className="hover-lift hide-mobile">AI Tools</Link>
          <Link href="/about" className="hover-lift">About</Link>
          <Link href="/contact" className="hover-lift">Contact</Link>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button className="glass hover-lift" style={{
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '13px',
            border: '1px solid var(--accent)',
            whiteSpace: 'nowrap'
          }}>
            Join
          </button>
        </div>
      </div>
    </nav>
  );
}
