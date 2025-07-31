import './Review.css';

const reviews = [
  {
    id: 1,
    name: 'Aarushi S.',
    review: 'Absolutely loved the diamond earrings I ordered! The quality and packaging are amazing.',
  },
  {
    id: 2,
    name: 'Mehul T.',
    review: 'Svarna Tales has the best Rakhi collection I’ve ever seen. Definitely ordering again!',
  },
  {
    id: 3,
    name: 'Priya M.',
    review: 'Received my custom pendant,it is so beautiful! The finish is just exquisite.',
  },
];

function Review() {
  return (
    <section className="soft-review-section">
      <h2 className="soft-review-title">Voices That Shine</h2>
      <div className="soft-review-list">
        {reviews.map((r) => (
          <blockquote className="soft-review" key={r.id}>
            <p className="soft-review-text">“{r.review}”</p>
             
            <footer className="soft-review-author">— <img src="/images/profile.png" alt="Customer" className="avatar" /> {r.name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export default Review;
