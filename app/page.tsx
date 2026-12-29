const products = [
  { name: 'Samsung Galaxy S24', price: '₦850,000', category: 'Smartphones' },
  { name: 'iPhone 15', price: '₦1,150,000', category: 'Smartphones' },
  { name: 'AirPods Pro', price: '₦180,000', category: 'Accessories' },
  { name: 'Samsung Galaxy Buds', price: '₦95,000', category: 'Accessories' },
];

export default function Home() {
  return (
    <main>
      <header>
        <h1>KhalidTech</h1>
        <p>Phones, Gadgets & Accessories</p>
      </header>

      <section className="hero">
        <h2>Welcome to KhalidTech</h2>
        <p>Your trusted online phone and gadget store in Nigeria.</p>
        <a href="#products">Shop Now</a>
      </section>

      <section id="products">
        <h2>Our Products</h2>
        <div className="products">
          {products.map((product) => (
            <article className="product" key={product.name}>
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <strong>{product.price}</strong>
              <a
                href={`https://wa.me/2348024935400?text=${encodeURIComponent(
                  `Hello KhalidTech, I want to order ${product.name}`
                )}`}
              >
                Order on WhatsApp
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>KhalidTech — Kano, Nigeria</p>
        <p>Delivery available across Nigeria.</p>
      </footer>
    </main>
  );
}
