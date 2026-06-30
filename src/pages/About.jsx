import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <div className="about-content">
        <span className="section-tag">✦ Our Story</span>
        <h2 className="section-title" style={{ marginBottom: '2rem' }}>About ÉLITE</h2>
        <p>ÉLITE was founded with one mission — to make premium fashion accessible to everyone. We believe that great style shouldn't come at the expense of quality or comfort.</p>
        <p>Our collections are carefully curated by a team of passionate designers who blend contemporary trends with timeless elegance — crafting pieces that speak for you.</p>
        <div className="about-stats">
          {[['2018', 'Founded'], ['50K+', 'Happy Customers'], ['1,200+', 'Products']].map(([num, label]) => (
            <div key={label} className="about-stat">
              <span>{num}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}