// Reusable ProductCard component.
// Props are received using the `props` keyword and read as props.name, props.price, etc.
function ProductCard(props) {
  return (
    <div className="product-card">
      <div className="product-image" style={{ background: props.color }}>
        <span role="img" aria-label={props.name}>
          {props.icon}
        </span>
      </div>
      <div className="product-info">
        <span className="product-category">{props.category}</span>
        <h3 className="product-name">{props.name}</h3>
        <p className="product-description">{props.description}</p>
        <div className="product-footer">
          <span className="product-price">${Number(props.price).toFixed(2)}</span>
          <span className="product-rating">★ {Number(props.rating).toFixed(1)}</span>
        </div>
        <button className="product-btn">Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
