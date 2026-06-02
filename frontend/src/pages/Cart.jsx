
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    totalPrice,
  } = useCart();

  return (
    <>


      <div className="container">
        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (
          <p>Cart is Empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id}>
                <h3>{item.name}</h3>

                <p>
                  ₹{item.price} ×
                  {item.quantity}
                </p>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  Remove
                </button>
              </div>
            ))}

            <h2>
              Total: ₹{totalPrice}
            </h2>
          </>
        )}
      </div>
       

      {/* Content */}


    </>
  );
}

export default Cart;