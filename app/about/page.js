export default function AboutPage() {
  return (
    <main className="container" style={{ padding: '80px 20px', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '40px' }}>About AIReviewer</h1>
      <div style={{ color: 'rgba(248, 250, 252, 0.8)', lineHeight: '1.8' }}>
        <p style={{ marginBottom: '20px', fontSize: '1.2rem' }}>
          Welcome to AIReviewer, your premier destination for unbiased, expert-led reviews of the latest AI tools and SaaS products.
        </p>
        
        <p style={{ marginBottom: '20px' }}>
          In the fast-paced world of artificial intelligence, it can be difficult to discern which tools actually deliver on their promises. Our mission is to provide clear, actionable insights that help professionals and businesses in the US and UK markets choose the right software to scale their operations.
        </p>

        <h2 style={{ color: 'var(--text-primary)', marginTop: '40px', marginBottom: '20px' }}>Our Evaluation Process</h2>
        <p style={{ marginBottom: '20px' }}>
          Every tool featured on our site undergoes a rigorous testing phase. We look at performance, ease of use, pricing transparency, and long-term value. Our ratings are independent and we do not accept payment for positive reviews.
        </p>

        <h2 style={{ color: 'var(--text-primary)', marginTop: '40px', marginBottom: '20px' }}>Our Team</h2>
        <p>
          We are a team of software engineers, AI researchers, and digital marketers with a passion for high-performance technology. We believe that AI is the single most important tool of our generation, and we want to help you master it.
        </p>
      </div>
    </main>
  );
}
