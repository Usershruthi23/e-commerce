

function Orders() {
  const orders = [
    {
      id: 1,
      product: "MacBook Pro",
      status: "Delivered",
      date: "01-Jun-2026"
    },
    {
      id: 2,
      product: "AirPods Pro",
      status: "Processing",
      date: "02-Jun-2026"
    }
  ];

  return (
    <>


      <div className="container">
        <h1>📦 My Orders</h1>

        {orders.length === 0 ? (
          <p>No Orders Found</p>
        ) : (
          orders.map((order) => (
            <div
              className="order-card"
              key={order.id}
            >
              <h3>{order.product}</h3>

              <p>📅 {order.date}</p>

              <p>🚚 {order.status}</p>
            </div>
          ))
        )}
      </div>


    </>
  );
}

export default Orders;