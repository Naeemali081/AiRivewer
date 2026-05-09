import { getToolBySlug } from "@/data/tools";
import AdSlot from "@/components/AdSlot";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ReviewPage({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return (
    <main className="container" style={{ padding: '60px 20px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 300px',
        gap: '40px'
      }}>
        {/* Main Content */}
        <article>
          <Link href="/" style={{ 
            color: 'var(--accent)', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            marginBottom: '30px'
          }}>
            ← Back to All Reviews
          </Link>

          <header style={{ marginBottom: '40px' }}>
            <div className="badge" style={{ 
              background: 'rgba(56, 189, 248, 0.1)', 
              color: 'var(--accent)', 
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '10px'
            }}>
              {tool.category}
            </div>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>{tool.title} Review 2026</h1>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', color: 'rgba(248, 250, 252, 0.6)' }}>
              <span>Published: May 8, 2026</span>
              <span>•</span>
              <span style={{ color: '#fbbf24', fontWeight: '700' }}>★ {tool.rating}/5.0</span>
            </div>
          </header>

          <div style={{ 
            width: '100%', 
            height: '450px', 
            position: 'relative', 
            borderRadius: '16px',
            overflow: 'hidden',
            marginBottom: '40px',
            border: '1px solid var(--border)'
          }}>
            <Image 
              src={tool.image} 
              alt={tool.title} 
              fill 
              sizes="(max-width: 768px) 100vw, 800px"
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>

          <div className="review-content" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            <p style={{ marginBottom: '30px' }}>
              In the rapidly evolving landscape of AI tools, <strong>{tool.title}</strong> has emerged as a significant player in the {tool.category} space. This year, the developers have introduced features that push the boundaries of what we thought was possible.
            </p>

            {/* Score Breakdown Section */}
            {tool.scoreBreakdown && (
              <div style={{
                background: 'var(--bg-secondary)',
                padding: '30px',
                borderRadius: '16px',
                marginBottom: '40px',
                border: '1px solid var(--border)'
              }}>
                <h3 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Performance Metrics</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  {Object.entries(tool.scoreBreakdown).map(([key, value]) => (
                    <div key={key}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', textTransform: 'capitalize' }}>
                        <span>{key}</span>
                        <span style={{ color: 'var(--accent)' }}>{value}%</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px' }}>
                        <div style={{ width: `${value}%`, height: '100%', background: 'var(--accent)', borderRadius: '3px', boxShadow: '0 0 10px var(--accent)' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Use Cases Section */}
            {tool.useCases && (
              <div style={{ marginBottom: '40px' }}>
                <h3 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Top Use Cases</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {tool.useCases.map((useCase, idx) => (
                    <span key={idx} style={{
                      padding: '8px 16px',
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '8px',
                      fontSize: '14px',
                      border: '1px solid var(--border)'
                    }}>
                      🎯 {useCase}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <AdSlot type="inline" />

            {/* In-Depth Detailed Sections */}
            {tool.detailedSections && tool.detailedSections.map((section, idx) => (
              <div key={idx} style={{ marginBottom: '50px' }}>
                <h2 style={{ fontSize: '2.2rem', marginBottom: '20px', color: 'var(--text-primary)' }}>{section.title}</h2>
                <div style={{ color: 'rgba(248, 250, 252, 0.8)', fontSize: '1.15rem', lineHeight: '1.9' }}>
                  {section.content.split('\n').map((para, i) => (
                    <p key={i} style={{ marginBottom: '20px' }}>{para}</p>
                  ))}
                </div>
                {idx === 0 && <AdSlot type="inline" />}
              </div>
            ))}

            {/* Comparison Section */}
            {tool.comparison && (
              <div style={{
                padding: '40px',
                background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                borderRadius: '20px',
                border: '1px solid var(--border)',
                marginBottom: '50px'
              }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>The Competition: {tool.title} vs Rivals</h2>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>{tool.comparison}</p>
              </div>
            )}

            {/* FAQ Section */}
            {tool.faqs && (
              <div style={{ marginBottom: '60px' }}>
                <h2 style={{ fontSize: '2.2rem', marginBottom: '30px' }}>Frequently Asked Questions</h2>
                {tool.faqs.map((faq, idx) => (
                  <div key={idx} style={{
                    marginBottom: '20px',
                    padding: '20px',
                    background: 'var(--bg-tertiary)',
                    borderRadius: '12px',
                    border: '1px solid var(--border)'
                  }}>
                    <h4 style={{ color: 'var(--accent)', marginBottom: '10px', fontSize: '1.1rem' }}>Q: {faq.question}</h4>
                    <p style={{ color: 'rgba(248, 250, 252, 0.7)' }}>{faq.answer}</p>
                  </div>
                ))}
              </div>
            )}

            <h2 style={{ fontSize: '2.2rem', marginTop: '60px', marginBottom: '20px' }}>The Expert Verdict</h2>
            <p style={{ 
              fontSize: '1.2rem', 
              color: 'var(--text-primary)', 
              padding: '30px', 
              borderLeft: '4px solid var(--accent)',
              background: 'rgba(6, 182, 212, 0.05)',
              marginBottom: '50px',
              fontStyle: 'italic',
              lineHeight: '1.8'
            }}>
              "{tool.verdict || tool.description}"
            </p>

            <div style={{
              background: 'var(--bg-secondary)',
              padding: '30px',
              borderRadius: '12px',
              border: '1px solid var(--accent)',
              marginTop: '40px'
            }}>
              <h3 style={{ marginBottom: '15px' }}>Pros</h3>
              <ul style={{ marginBottom: '25px', listStyle: 'none' }}>
                {tool.pros.map((pro, index) => (
                  <li key={index} style={{ marginBottom: '8px' }}>✓ {pro}</li>
                ))}
              </ul>
              <h3 style={{ marginBottom: '15px' }}>Cons</h3>
              <ul style={{ listStyle: 'none' }}>
                {tool.cons.map((con, index) => (
                  <li key={index} style={{ marginBottom: '8px' }}>✗ {con}</li>
                ))}
              </ul>
              
              <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <strong>Pricing:</strong> {tool.pricing}
              </div>
            </div>
          </div>
        </article>

        {/* Sidebar Ads */}
        <aside>
          <div style={{ position: 'sticky', top: '100px' }}>
            <AdSlot type="sidebar" />
            <div style={{ marginTop: '20px' }}>
               <AdSlot type="sidebar" />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
