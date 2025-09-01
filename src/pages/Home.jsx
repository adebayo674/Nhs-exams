import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="text-center p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to ShopEasy 🛒</h1>
      <p className="text-gray-600 mb-6">Find the best deals on your favorite products!</p>
      <Link to="/products" className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700">
        Shop Now
      </Link>
    </section>
  );
}