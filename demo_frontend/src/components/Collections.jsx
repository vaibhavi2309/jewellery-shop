import React from "react";
import "./Collections.css"; 

const collections = [
   {
    name: "Custom Collection",
    description: " Personalized and made-to-order designs.",
    features: [
      "Rings with names",
      "Pendants with names",
      "Birthstone bracelets",
      "Custom couple bracelets"
    ],
    rating: 5,
    image: "/images/customc.webp",
  },
  {
    name: "Gift Collection",
    description: " Perfect for birthdays, anniversaries, and festivals.",
    features: [
      "Couple bracelets",
      "Pendant gift sets",
      "Delicate earrings",
      "Occasion-themed boxes"
    ],
    rating: 4,
    image: "/images/gifting.webp",
  },
  {
    name: "Rajeshahi Collection",
    description: " Traditional Temple jewelry.",
    features: [
      "Intricate gold necklaces",
      "Heritage earrings",
      "Bridal sets"
    ],
    rating: 5,
    image: "/images/templeC.jpg",
  },
  {
    name: "Bracelet Boutique",
    description: " Dedicated bracelet collection.",
    features: [
      "Charm bracelets",
      "Kada-style for men",
      "Gold & silver bangles",
      "Beaded & designer pieces"
    ],
    rating: 5,
    image: "/images/gdbracelet.webp",
  },
  {
    name: "Wedding Collection",
    description: " Heavy bridal and groom pieces.",
    features: [
      "Necklaces, maang tikka sets",
      "Kadas and anklets",
      "Bridal bangles and chokers"
    ],
    rating: 5,
    image: "/images/bride.jpg",
  },
  {
    name: "Rakhi Collection",
    description: " Gold, silver, and stone rakhis.",
    features: [
      "Brother-sister rakhis",
      "Bhaiya-Bhabhi sets",
      "Kids designer rakhis",
      "Rakhi + gift box combos"
    ],
    rating: 4,
    image: "/images/rcol.jpg",
  },
  {
    name: "Legends",
    description: " Bold, minimal, and stylish jewelry for men.",
    features: [
      "Chains",
      "Signet rings",
      "Bracelets/kadas",
      "Pendant necklaces"
    ],
    rating: 4,
    image: "/images/mens.jpg",
  },
  {
    name: "Grace & Glow",
    description: " Elegant and trend-driven for modern women.",
    features: [
      "Modern gold designs",
      "Diamond earrings",
      "Pearl chokers",
      "Statement rings"
    ],
    rating: 5,
    image: "/images/modernc.jpg",
  },
  {
    name: "Tiny Treasures",
    description: " Cute and safe jewelry for kids.",
    features: [
      "Cartoon rakhis",
      "Tiny bracelets",
      "Lockets",
      "Birthstone chains"
    ],
    rating: 5,
    image: "/images/kids.webp",
  },
  {
    name: "The Gem Garden",
    description: " Jewelry by precious and semi-precious stones.",
    features: [
      "Ruby, Emerald, Sapphire",
      "Pearl sets",
      "Semi-precious combos"
    ],
    rating: 4,
    image: "/images/ruby.jpg",
  },
  {
    name: "Subtle Spark",
    description: " Simple, classy, everyday jewelry.",
    features: [
      "Lightweight earrings",
      "Minimal pendants",
      "Daily use bangles"
    ],
    rating: 5,
    image: "/images/evd.webp",
  },
];

const Collections = () => {
  return (
    <div className="collection-container">
       <h2 className="tx">Our Signature Collections</h2>
      <p className="subtitle">
        Discover timeless elegance in every piece. From sparkling diamonds to
        radiant gold, handcrafted temple jewelry to modern custom designs —
        explore collections made for every occasion and every story.
      </p>
      {collections.map((item, index) => (
        <div className="collection-card" key={index}>
          <img src={item.image} alt={item.name} className="collection-image" />
          <div className="collection-content">
            <h2>{item.name}</h2>
            <p className="description">{item.description}</p>
            <ul className="features">
              {item.features.map((feat, i) => (
                <li key={i}>✔ {feat}</li>
              ))}
            </ul>
            <div className="rating">
              {"⭐".repeat(item.rating)}{" "}
              <span className="rating-text">({item.rating}/5)</span>
            </div>
            <button className="view-btn">View Collection</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Collections;
