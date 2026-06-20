import "./App.css";

function Star({ filled, half }) {
  if (half) {
    return <span className="star star-half">★</span>;
  }
  return <span className={`star ${filled ? "star-filled" : "star-empty"}`}>★</span>;
}

function RatingStars({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<Star key={i} filled />);
    } else if (rating >= i - 0.5) {
      stars.push(<Star key={i} half />);
    } else {
      stars.push(<Star key={i} />);
    }
  }
  return <div className="rating-stars">{stars}</div>;
}

export default function ProductCard({ product, onAddToCart }) {
  const { name, category, price, rating, image } = product;

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img src={image} alt={name} className="product-image" loading="lazy" />
        <span className="product-category-badge">{category}</span>
      </div>

      <div className="product-info">
        <h3 className="product-name">{name}</h3>

        <div className="product-rating-row">
          <RatingStars rating={rating} />
          <span className="rating-value">{rating.toFixed(1)}</span>
        </div>

        <div className="product-bottom-row">
          <span className="product-price">${price.toFixed(2)}</span>
          <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
