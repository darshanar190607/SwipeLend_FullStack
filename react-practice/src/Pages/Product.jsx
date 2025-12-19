import React, { useEffect, useState } from "react";

const Products = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:3000/products");
        const data = await res.json();

        if (data.success) {
          setProducts(data.data);
        } else {
          setError("Unable to fetch products");
        }
      } catch (err) {
        setError("Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  
  const addToCart = (product) => {
    const exists = cart.find(item => item._id === product._id);

    if (exists) {
      setCart(
        cart.map(item =>
          item._id === product._id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (error) return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;

  return (
    <div style={page}>
      <h1 style={title}>Products</h1>

      <div style={grid}>
        {products.map((product) => (
          <div key={product._id} style={card}>
            <img src={product.image} alt={product.title} style={image} />

            <div style={cardBody}>
              <h3 style={name}>{product.title}</h3>
              <p style={desc}>{product.description}</p>
              <p style={price}>₹{product.price}</p>

              {/* ✅ ADD TO CART BUTTON */}
              <button
                style={btn}
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ===== Inline Styles ===== */

const page = {
  padding: "30px",
  backgroundColor: "#f4f6f8",
  minHeight: "100vh",
};

const title = {
  textAlign: "center",
  marginBottom: "30px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "20px",
};

const card = {
  backgroundColor: "#fff",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
};

const image = {
  width: "100%",
  height: "180px",
  objectFit: "cover",
};

const cardBody = {
  padding: "15px",
};

const name = {
  margin: "0 0 8px",
};

const desc = {
  fontSize: "14px",
  color: "#555",
};

const price = {
  marginTop: "10px",
  fontWeight: "bold",
  color: "#2c3e50",
};

const btn = {
  marginTop: "10px",
  width: "100%",
  padding: "8px",
  backgroundColor: "#4480FF",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Products;
