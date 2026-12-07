import ProductCard from "./components/ProductCard.jsx";
import products from "./data/products.js";

function App() {
  return (
    <div className="container">
      <h1 className="page-title">Web Engineering Lab – ProductCard</h1>

      {/* ---------------- Task 1: Individual Props ---------------- */}
      <section>
        <h2 className="section-title">Task 1: Individual Props</h2>
        <p className="section-sub">
          Five ProductCard components, each receiving its details as individual props.
        </p>
        <div className="grid">
          <ProductCard
            name="Wireless Headphones"
            price={59.99}
            category="Audio"
            rating={4.5}
            icon="🎧"
            color="#dbeafe"
            description="Noise-isolating over-ear headphones with 30-hour battery life."
          />
          <ProductCard
            name="Smart Watch"
            price={129.0}
            category="Wearables"
            rating={4.3}
            icon="⌚"
            color="#fce7f3"
            description="Tracks heart rate, sleep and workouts with a bright AMOLED display."
          />
          <ProductCard
            name="Mechanical Keyboard"
            price={74.5}
            category="Accessories"
            rating={4.7}
            icon="⌨️"
            color="#dcfce7"
            description="RGB backlit keyboard with tactile blue switches."
          />
          <ProductCard
            name="Gaming Mouse"
            price={34.99}
            category="Accessories"
            rating={4.4}
            icon="🖱️"
            color="#fef3c7"
            description="Ergonomic mouse with 16000 DPI sensor and programmable buttons."
          />
          <ProductCard
            name="Laptop Backpack"
            price={44.0}
            category="Bags"
            rating={4.6}
            icon="🎒"
            color="#ede9fe"
            description="Water-resistant backpack that fits laptops up to 15.6 inches."
          />
        </div>
      </section>

      {/* ---------------- Task 2: Product Listing ---------------- */}
      <section>
        <h2 className="section-title">Task 2: Product Listing</h2>
        <p className="section-sub">
          {products.length} products rendered from an array using .map() with unique keys.
        </p>
        <div className="grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              rating={product.rating}
              icon={product.icon}
              color={product.color}
              description={product.description}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
