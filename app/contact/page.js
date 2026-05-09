export default function ContactPage() {
  return (
    <main className="container" style={{ padding: '80px 20px', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '40px' }}>Contact Us</h1>
      <div style={{ color: 'rgba(248, 250, 252, 0.8)', lineHeight: '1.8' }}>
        <p style={{ marginBottom: '40px' }}>
          Have a question, feedback, or a tool you'd like us to review? We'd love to hear from you.
        </p>
        
        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Name</label>
            <input type="text" className="glass" style={{ 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              color: 'white'
            }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Email</label>
            <input type="email" className="glass" style={{ 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              color: 'white'
            }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Message</label>
            <textarea className="glass" rows="6" style={{ 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              color: 'white',
              resize: 'none'
            }}></textarea>
          </div>

          <button style={{
            background: 'var(--accent)',
            color: 'var(--bg-primary)',
            padding: '15px',
            borderRadius: '8px',
            fontWeight: '700',
            marginTop: '10px',
            cursor: 'pointer'
          }}>
            Send Message
          </button>
        </form>

        <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid var(--border)' }}>
          <h3 style={{ marginBottom: '10px' }}>Email</h3>
          <p>support@aireviewer.com</p>
        </div>
      </div>
    </main>
  );
}
