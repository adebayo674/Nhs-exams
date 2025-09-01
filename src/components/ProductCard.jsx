export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:scale-105 transition">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-lg" />
      <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600">${product.price}</p>
      <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700">
        Add to Cart
      </button>
    </div>
  );
}