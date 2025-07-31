import './Rakhiscroll.css';

const rakhiItems = [
  { id: 1, name: "Gold Rakhi", img: "/images/grakhi.jpg" },
  { id: 2, name: "Silver Rakhi", img: "/images/silr.webp" },
  { id: 3, name: "Diamond Rakhi", img: "/images/goldrakhi.jpg" },
  { id: 4, name: "Custom Rakhi", img: "/images/rakhi2.jpg" },
  { id: 5, name: "Pearl Rakhi", img: "/images/prakhi.jpg" },
];

function Rakhiscroll() {
  return (
    <section className="rakhi-section">
      <h2 className="rakhi-title"> Rakhi Collection</h2>
      <div className="rakhi-scroll">
        {rakhiItems.map((item) => (
          <div className="rakhi-card" key={item.id}>
            <img src={item.img} alt={item.name} className="rakhi-img" />
            <p className="rakhi-name">{item.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Rakhiscroll;
