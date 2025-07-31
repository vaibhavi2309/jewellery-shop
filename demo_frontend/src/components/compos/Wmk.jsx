import './Wmk.css';

const audienceCategories = [
  {
    title: "Women's Collection",
    image: "/images/women1.webp",
  },
  {
    title: "Men's Collection",
    image: "/images/1men.jpg",
  },
  {
    title: "Kids' Collection",
    image: "/images/kido.webp",
  },
];

function Wmk() {
  return (
    <section className="audience-section">
      <h2 className="audience-title"> Shop by Audience</h2>
      <div className="audience-grid">
        {audienceCategories.map((item, index) => (
          <div className="audience-card" key={index}>
            <img src={item.image} alt={item.title} className="audience-img" />
            <div className="audience-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Wmk;
