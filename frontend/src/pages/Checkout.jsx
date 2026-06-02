
function Checkout() {
  return (
    <>


      <div className="container">
        <h1>Checkout</h1>

        <form>
          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="text"
            placeholder="Address"
          />

          <input
            type="text"
            placeholder="Phone Number"
          />

          <button>
            Place Order
          </button>
        </form>
      </div>
       

      {/* Content */}


    </>
  );
}

export default Checkout;