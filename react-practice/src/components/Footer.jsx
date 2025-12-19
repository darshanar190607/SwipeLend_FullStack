import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      
      <div style={styles.top}>
        <div>
          <h4>Get to Know Us</h4>
          <p>About Us</p>
          <p>Careers</p>
          <p>Press Releases</p>
        </div>

        <div>
          <h4>Connect with Us</h4>
          <p>Facebook</p>
          <p>Twitter</p>
          <p>Instagram</p>
        </div>

        <div>
          <h4>Make Money with Us</h4>
          <p>Sell on Our Platform</p>
          <p>Affiliate Program</p>
          <p>Advertise Your Products</p>
        </div>

        <div>
          <h4>Let Us Help You</h4>
          <p>Customer Service</p>
          <p>Returns</p>
          <p>Privacy Policy</p>
        </div>
      </div>

      <div style={styles.bottom}>
        © 2025 MyShop. All rights reserved.
      </div>

    </footer>
  );
};
const styles = {
  footer: {
    background: "#232F3E",
    color: "#fff",
    marginTop: "40px"
  },
  top: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "30px",
    padding: "40px"
  },
  bottom: {
    borderTop: "1px solid #3a4553",
    padding: "15px",
    textAlign: "center",
    fontSize: "14px"
  }
};


export default Footer;
