import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";


const Home = ({ isLoggedIn,setIsLoggedIn }) => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(res => res.json())
      .then(data => setProducts(data.data))
      .catch(err => console.log(err));
  }, []);
  function handleLogout() {
  localStorage.removeItem("token");  // remove JWT
  setIsLoggedIn(false);              // update React state
  alert("You have logged out");
  navigate("/signin");   
}



  const handleBlockedClick = () => {
    alert("Please login to continue");
  };
  const categories = [
  {
    name: "Electronics",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    name: "Fashion",
    img: "https://images.unsplash.com/photo-1521334884684-d80222895322"
  },
  {
    name: "Home",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },
  {
    name: "Books",
    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794"
  }
];


  return (
    
    <div style={{ backgroundColor: "#f3f3f3" }}>
    

      {/* HERO */}
      <section style={styles.hero}>
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
          alt="hero"
          style={styles.heroImg}
        />
        <div style={styles.heroText}>
          <h1 style={{ fontSize: "40px" }}>Big Deals</h1>
          <p style={{ fontSize: "18px" }}>Best prices everyday</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={styles.section}>
        <h2>Shop by Category</h2>

        <div style={styles.categoryGrid}>
          {categories.map((cat, i) => (
            <div
              key={i}
              style={styles.categoryCard}
              onClick={!isLoggedIn ? handleBlockedClick : undefined}
            >
              <img src={cat.img} alt={cat.name} style={styles.categoryImg} />
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section style={styles.section}>
        <h2>Featured Products</h2>
        <div style={styles.productGrid}>
          {products.map(product => (
            <div
              key={product._id}
              style={styles.productCard}
              onClick={!isLoggedIn ? handleBlockedClick : undefined}
            >
              <img src={product.image} alt={product.title} style={styles.productImg} />

              <h3>{product.title}</h3>

              {isLoggedIn ? (
                <>
                  <p style={styles.price}>₹ {product.price}</p>
                  <button style={styles.btn}>Add to Cart</button>
                </>
              ) : (
                <p style={styles.locked}>Login to see price</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
      {isLoggedIn && (
  <button 
    onClick={handleLogout} 
    style={{
      position: "fixed",
      top: "20px",
      right: "20px",
      padding: "10px 20px",
      backgroundColor: "#ff4d4f",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      zIndex: 1000
    }}
  >
    Logout
  </button>
)}

    </div>
  );
};
const styles = {
  hero: {
    position: "relative",
    height: "350px",
    marginBottom: "30px"
  },
  heroImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },
  heroText: {
    position: "absolute",
    top: "30%",
    left: "5%",
    color: "#fff"
  },
  section: {
    padding: "20px 40px"
  },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "20px"
  },
  categoryCard: {
    background: "#fff",
    borderRadius: "8px",
    textAlign: "center",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  categoryImg: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderTopLeftRadius: "8px",
    borderTopRightRadius: "8px"
  },
  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px"
  },
  productCard: {
    background: "#fff",
    padding: "15px",
    borderRadius: "8px",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  productImg: {
    width: "100%",
    height: "200px",
    objectFit: "cover"
  },
  price: {
    color: "#B12704",
    fontWeight: "bold"
  },
  locked: {
    color: "gray",
    fontStyle: "italic"
  },
  btn: {
    backgroundColor: "#FFA41C",
    border: "none",
    padding: "8px",
    width: "100%",
    cursor: "pointer",
    borderRadius: "4px"
  }
};


export default Home;
