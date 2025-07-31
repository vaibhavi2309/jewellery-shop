import './Gridwmk.css';

const collections = [
  {
    title: "Gold Elegance",
    image: "/images/earrings.webp",
  },
  {
    title: "Silver Grace",
    image: "/images/ring.webp",
  },
  {
    title: "Dazzling Diamonds",
    image: "/images/db.jpg",
  },
  {
    title: "Temple Traditions",
    image: "/images/tg2.jpg",
  },
];

function Gridwmk() {
  return (
    <section className="featured-section">
      <h2 className="featured-title">Featured Collections</h2>
      <div className="featured-grid">
        {collections.map((item, index) => (
          <div className="featured-card" key={index}>
            <img src={item.image} alt={item.title} className="featured-img" />
            <div className="featured-caption">{item.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gridwmk;
