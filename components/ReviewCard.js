import Link from 'next/link';
import Image from 'next/image';

export default function ReviewCard({ tool }) {
  const { title, description, rating, category, slug, image } = tool;

  return (
    <Link href={`/reviews/${slug}`} className="glass hover-lift" style={{
      borderRadius: '16px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      border: '1px solid var(--border)'
    }}>
      <div style={{
        height: '200px',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '20px',
        overflow: 'hidden'
      }}>
        {/* Optimized Image */}
        <Image 
          src={image} 
          alt={title} 
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          style={{ 
            objectFit: 'cover',
            zIndex: 0
          }}
        />
        {/* Overlay for better text readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.7))',
          zIndex: 1
        }}></div>

        <span style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          background: 'var(--accent)',
          color: 'var(--bg-primary)',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold',
          zIndex: 2
        }}>
          {rating} / 5
        </span>
        {rating >= 4.8 && (
          <span style={{
            position: 'absolute',
            top: '15px',
            left: '15px',
            background: 'var(--accent-secondary)',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '10px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 0 15px rgba(139, 92, 246, 0.4)',
            zIndex: 2
          }}>
            Expert Choice
          </span>
        )}
        <span style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(5px)',
          padding: '4px 12px',
          borderRadius: '4px',
          fontSize: '10px',
          color: 'white',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          zIndex: 2,
          position: 'relative'
        }}>
          {category}
        </span>
      </div>
      
      <div style={{ padding: '25px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ marginBottom: '10px', fontSize: '20px' }}>{title}</h3>
        <p style={{ 
          color: 'var(--text-secondary)', 
          fontSize: '14px', 
          marginBottom: '20px',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {description}
        </p>
        
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: 'var(--accent)' }}>Read Review &rarr;</span>
        </div>
      </div>
    </Link>
  );
}
