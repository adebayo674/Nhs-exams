import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Wireless Headphones", price: 59.99, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Smart Watch", price: 120.00, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Bluetooth Speaker", price: 39.99, image: "https://via.placeholder.com/200" },
  { id: 4, name: "Gaming Mouse", price: 29.99, image: "https://via.placeholder.com/200" },
];

export default function Products() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}