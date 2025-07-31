import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './Cards.css'; 

function Cards() {
  const categories = [
    {
      title: "Gold Jewelry",
      caption: "Timeless Radiance in Every Karat",
      image: "/images/g1.jpg",
    },
    {
      title: "Silver Grace",
      caption: "Understated. Elegant. Always.",
      image: "/images/s1.jpg",
    },
    {
      title: "Diamond Sparkle",
      caption: "Sparkle That Speaks for Itself",
      image: "/images/d1.jpg",
    },
    {
      title: "Temple Collection",
      caption: "Sacred Artistry in Every Detail",
      image: "/images/t2.webp",
    },
    {
      title: "Custom Designs",
      caption: "Crafted Just for You",
      image: "/images/c1.webp",
    },
    {
      title: "Stone Beauties",
      caption: "A Symphony of Rubies, Pearls, and More",
      image: "/images/s7.jpg",
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 section-title">Category Highlights</h2>
      <Row xs={1} sm={2} md={3} className="g-4">
        {categories.map((item, idx) => (
          <Col key={idx}>
            <Card className="category-card h-100 shadow-sm border-0">
              <Card.Img variant="top" src={item.image} className="img-fluid rounded-top" />
              <Card.Body className="text-center">
                <Card.Title className="fw-bold card-title-custom">{item.title}</Card.Title>
                <Card.Text className="text-muted small">{item.caption}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Cards;
