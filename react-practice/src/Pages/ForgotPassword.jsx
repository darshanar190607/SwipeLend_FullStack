import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/forgetPassword", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setMsg(data.msg);

    if (res.ok) {
      setTimeout(() => {
        navigate("/reset-password", { state: { email } });
      }, 1500);
    }
  }

  return (
    <div style={pageStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <div style={formTitleStyle}>
          <span>forgot your</span>
        </div>
        <div style={title2Style}>
          <span>PASSWORD</span>
        </div>

        <p style={helperTextStyle}>
          Enter the email linked with your account.
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          required
        />

        <section style={bgStarsStyle}>
          <span style={starStyle}></span>
          <span style={starStyle}></span>
          <span style={starStyle}></span>
          <span style={starStyle}></span>
        </section>

        <button type="submit" style={buttonStyle}>
          <span className="sign-text">Send OTP</span>
        </button>

        {msg && <p style={msgStyle}>{msg}</p>}
      </form>
    </div>
  );
};

const pageStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  backgroundColor: "#e0e0e0",
  margin: 0,
  padding: 0,
};

const formStyle = {
  position: "relative",
  display: "block",
  padding: "2.2rem",
  maxWidth: "350px",
  background:
    "linear-gradient(14deg, rgba(2, 0, 36, 0.8) 0%, rgba(24, 24, 65, 0.7) 66%, rgb(20, 76, 99) 100%), radial-gradient(circle, rgba(2, 0, 36, 0.5) 0%, rgba(32, 15, 53, 0.2) 65%, rgba(14, 29, 28, 0.9) 100%)",
  border: "2px solid #fff",
  boxShadow: "rgba(0, 212, 255) 0px 0px 50px -15px",
  overflow: "hidden",
  zIndex: 1,
  borderRadius: "8px",
  textAlign: "center",
};

const formTitleStyle = {
  fontSize: "1.25rem",
  lineHeight: "1.75rem",
  fontFamily: "monospace",
  fontWeight: "600",
  textAlign: "center",
  color: "#fff",
  textShadow: "1px 1px 1px rgba(0, 0, 0, 0.7)",
};

const title2Style = {
  display: "block",
  marginTop: "-0.5rem",
  fontSize: "2.1rem",
  fontWeight: "800",
  fontFamily: "Arial, Helvetica, sans-serif",
  textAlign: "center",
  WebkitTextStroke: "#fff 0.1rem",
  letterSpacing: "0.2rem",
  color: "transparent",
  position: "relative",
  textShadow: "0px 0px 16px #cecece",
};

const helperTextStyle = {
  color: "#e0e0e0",
  fontSize: "0.8rem",
  margin: "0.8rem 0 0.6rem",
  fontFamily: "monospace",
};

const inputStyle = {
  outline: "none",
  border: "2px solid #ffffff",
  margin: "8px 0",
  fontFamily: "monospace",
  borderRadius: "4px",
  backgroundColor: "#fff",
  padding: "6px",
  fontSize: "0.875rem",
  lineHeight: "1.25rem",
  width: "250px",
  boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
};

const buttonStyle = {
  position: "relative",
  display: "block",
  padding: "8px",
  background: "linear-gradient(90deg, #243949 0%, #517fa4 100%)",
  color: "#ffffff",
  textShadow: "1px 1px 1px rgba(0, 0, 0, 0.5)",
  fontSize: "0.875rem",
  lineHeight: "1.25rem",
  fontWeight: "500",
  width: "100%",
  textTransform: "uppercase",
  overflow: "hidden",
  marginTop: "8px",
  border: "none",
};

const msgStyle = {
  marginTop: "8px",
  color: "#ffdede",
  fontSize: "0.8rem",
  fontFamily: "monospace",
};

const bgStarsStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  zIndex: -2,
  backgroundSize: "cover",
  animation: "animateBg 50s linear infinite",
};

const starStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  width: "4px",
  height: "4px",
  background: "#fff",
  borderRadius: "50%",
  boxShadow:
    "0 0 0 4px rgba(255, 255, 255, 0.1), 0 0 0 8px rgba(255, 255, 255, 0.1), 0 0 20px rgba(255, 255, 255, 0.1)",
  animation: "animate 3s linear infinite",
};

export default ForgotPassword;
