import React from "react";

const Cart = ({ cart, setCart }) => {

  // ➕ Increase quantity
  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item._id === id ? { ...item, qty: item.qty + 1 } : item
    ));
  };

  // ➖ Decrease quantity
  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item._id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    ));
  };

  // ❌ Remove item
  const removeItem = (id) => {
    setCart(cart.filter(item => item._id !== id));
  };

  // 💰 Total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Your cart is empty 🛒</h2>;
  }

  const checkoutHandler = async () => {
  const res = await fetch("http://localhost:3000/api/payment/create-order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ amount: total })
  });

  const order = await res.json();

  const options = {
    key: "rzp_test_R5JraEzsLicTs0", // TEST KEY ID
    amount: order.amount,
    currency: "INR",
    name: "SwipeLend",
    description: "Test Transaction",
    order_id: order.id,
    handler: function (response) {
      alert("Payment Successful ✅");
      console.log(response);
    },
    prefill: {
      name: "Test User",
      email: "test@email.com",
      contact: "9999999999"
    },
    theme: {
      color: "#3399cc"
    }
  };

  const razor = new window.Razorpay(options);
  razor.open();
};


  return (
    <div style={page}>
      <div style={container}>

        <h3 style={title}>Your Cart</h3>

        {cart.map(item => (
          <div key={item._id} style={product}>

            <img src={item.image} alt={item.title} style={img} />

            <div style={{ flex: 1 }}>
              <span style={name}>{item.title}</span>
              <p>₹{item.price}</p>
            </div>

            <div style={qtyBox}>
              <button onClick={() => decreaseQty(item._id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(item._id)}>+</button>
            </div>

            <span style={price}>₹{item.price * item.qty}</span>

            <button onClick={() => removeItem(item._id)} style={remove}>
              ✕
            </button>
          </div>
        ))}

        <div style={footer}>
          <h3>Total: ₹{total}</h3>

          <button style={checkoutBtn} onClick={checkoutHandler}>
            Checkout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Cart;

/* ===== Inline Styles (Uiverse Inspired) ===== */

const page = {
  padding: "40px",
  background: "#f4f6f8",
  minHeight: "100vh",
};

const container = {
  maxWidth: "700px",
  margin: "auto",
  background: "#fff",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const title = {
  marginBottom: "20px",
};

const product = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 0",
  borderBottom: "1px solid #eee",
};

const img = {
  width: "60px",
  height: "60px",
  objectFit: "cover",
  borderRadius: "8px",
};

const name = {
  fontWeight: "600",
};

const qtyBox = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const price = {
  fontWeight: "600",
  width: "80px",
  textAlign: "right",
};

const remove = {
  border: "none",
  background: "transparent",
  color: "red",
  cursor: "pointer",
};

const footer = {
  marginTop: "20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const checkoutBtn = {
  background: "linear-gradient(180deg,#4480FF,#115DFC)",
  color: "#fff",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
}