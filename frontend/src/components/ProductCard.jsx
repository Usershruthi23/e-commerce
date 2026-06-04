import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      className="card"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>⭐ {product.rating}</p>

      <p>₹ {product.price}</p>


      <h3>{product.name}</h3>
      <p>📂 {product.category}</p>
      <p>{product.desc}</p>
      <p>⭐ {product.rating}</p>
      <p>📝 {product.reviews} Reviews</p>
      <p>📦 Stock: {product.stock}</p>
      {
        product.badge &&
        (
          <span className="badge">
            {product.badge}
          </span>
        )
      }

      <p>₹ {product.price}</p>

      <button
        onClick={() => addToCart(product)}
      >
        🛒 Add To Cart
      </button>
    </motion.div>
  );
}

export default ProductCard;