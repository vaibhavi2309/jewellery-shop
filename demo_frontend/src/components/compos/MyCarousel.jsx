import Carousel from 'react-bootstrap/Carousel';
import './MyCarousel.css'

function MyCarousel() {
  return (
    <Carousel data-bs-theme="dark">
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/images/i3.webp"
          alt="First slide"
        />
        <Carousel.Caption>
          <h5>Welcome to Svarna Tales</h5>
          <p>Where Tradition Meets Timeless Glamour</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/images/banner2.jpg"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h5>Rakhi Collection 2025</h5>
          <p>Gold & Silver Rakhis – A Touch of Love and Luxury.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/images/cc.webp"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h5>Celebrate with Elegance</h5>
          <p>Explore Gold, Silver & Stone Jewelry for Every Occasion.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default MyCarousel;