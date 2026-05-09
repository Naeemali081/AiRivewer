import ReviewCard from "@/components/ReviewCard";
import AdSlot from "@/components/AdSlot";
import { tools } from "@/data/tools";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero" style={{
        padding: '100px 0 60px',
        textAlign: 'center',
        background: 'radial-gradient(circle at center, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div className="container">
          <span className="badge" style={{
            display: 'inline-block',
            padding: '6px 16px',
            borderRadius: '20px',
            background: 'rgba(56, 189, 248, 0.1)',
            color: 'var(--accent)',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '20px',
            border: '1px solid rgba(56, 189, 248, 0.2)'
          }}>
            Updated for 2026
          </span>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
            fontWeight: '700',
            marginBottom: '20px',
            lineHeight: '1.1',
            fontFamily: 'var(--font-outfit)'
          }}>
            Discover the Best <br/>
            <span className="gradient-text">AI Tools & SaaS</span>
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: 'rgba(248, 250, 252, 0.7)',
            maxWidth: '700px',
            margin: '0 auto 40px',
            lineHeight: '1.6'
          }}>
            Unbiased reviews, expert ratings, and exclusive insights into the software shaping the future of productivity and creativity.
          </p>

          <AdSlot type="top" />
        </div>
      </section>

      {/* Tools Grid Section */}
      <section id="reviews" style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '50px',
            gap: '25px'
          }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '10px' }}>Latest Reviews</h2>
              <p style={{ color: 'rgba(248, 250, 252, 0.6)', fontSize: '1.1rem' }}>Browse our most recent hands-on evaluations.</p>
            </div>
            
            {/* Filter Styled Select */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '250px' }}>
              <select className="glass" style={{
                padding: '14px 40px 14px 25px',
                borderRadius: '15px',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                appearance: 'none',
                fontSize: '15px',
                fontWeight: '600',
                width: '100%',
                border: '1px solid var(--border)',
                textAlign: 'left'
              }}>
                <option>All Categories</option>
                <option>Image Generation</option>
                <option>Productivity</option>
                <option>Development</option>
              </select>
              <div style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none',
                color: 'var(--accent)',
                fontSize: '12px'
              }}>▼</div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {tools.map(tool => (
              <ReviewCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* Ad Break */}
      <section style={{ paddingBottom: '80px' }}>
        <div className="container">
          <AdSlot type="inline" />
        </div>
      </section>
    </main>
  );
}
