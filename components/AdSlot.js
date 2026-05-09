export default function AdSlot({ type, className = "" }) {
  const adTypes = {
    top: "ad-top-banner",
    sidebar: "ad-sidebar",
    inline: "ad-inline"
  };

  return (
    <div className={`ad-container ${adTypes[type] || ""} ${className}`}>
      {/* AdSense code would go here */}
      <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
        Ads Placeholder ({type})
      </div>
    </div>
  );
}
