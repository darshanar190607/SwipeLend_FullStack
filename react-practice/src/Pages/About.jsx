import React from "react";

function About() {
  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: "#f4f6f8",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      maxWidth: "900px",
      width: "100%",
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      padding: "30px",
      display: "flex",
      gap: "30px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    },
    imageBox: {
      width: "250px",
      height: "250px",
      borderRadius: "12px",
      border: "2px dashed #ccc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      backgroundColor: "#fafafa",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    content: {
      flex: 1,
    },
    title: {
      fontSize: "32px",
      fontWeight: "bold",
      marginBottom: "10px",
      color: "#222",
    },
    subtitle: {
      fontSize: "16px",
      color: "#666",
      marginBottom: "20px",
    },
    text: {
      fontSize: "16px",
      lineHeight: "1.7",
      color: "#444",
      marginBottom: "15px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Image Box */}
        <div style={styles.imageBox}>
          {/* Replace src with your image */}
          <img
            src="/your-image.jpg"
            alt="Founder"
            style={styles.image}
          />
          {/* If image not added, comment img and show text */}
          {/* <span>Add Your Image</span> */}
        </div>

        {/* Content */}
        <div style={styles.content}>
          <h1 style={styles.title}>About Us</h1>
          <p style={styles.subtitle}>My journey behind SwipeLend</p>

          <p style={styles.text}>
            SwipeLend didn’t start as a perfect idea. It started with confusion,
            late nights, bugs, and constant learning. At the beginning, nothing
            worked the way I expected it to.
          </p>

          <p style={styles.text}>
            I struggled with backend logic, frontend bugs, API errors, and
            authentication issues. There were moments when I felt completely
            stuck and doubted myself.
          </p>

          <p style={styles.text}>
            But instead of quitting, I kept going. I broke things, fixed them,
            learned from mistakes, and slowly improved. Every error taught me
            something new.
          </p>

          <p style={styles.text}>
            SwipeLend is not just an application — it represents growth,
            patience, and persistence. This project shows how challenges can be
            turned into experience and ideas into reality.
          </p>

          <p style={styles.text}>
            Thank you for being part of this journey. 
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
