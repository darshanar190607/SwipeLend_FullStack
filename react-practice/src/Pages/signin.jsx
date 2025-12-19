import React from 'react';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

const signin = ({setIsLoggedIn}) => {
  const pageStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#e0e0e0',
    margin: 0,
    padding: 0,
  };

  const formStyle = {
    position: 'relative',
    display: 'block',
    padding: '2.2rem',
    maxWidth: '350px',
    background:
      'linear-gradient(14deg, rgba(2, 0, 36, 0.8) 0%, rgba(24, 24, 65, 0.7) 66%, rgb(20, 76, 99) 100%), radial-gradient(circle, rgba(2, 0, 36, 0.5) 0%, rgba(32, 15, 53, 0.2) 65%, rgba(14, 29, 28, 0.9) 100%)',
    border: '2px solid #fff',
    boxShadow: 'rgba(0, 212, 255) 0px 0px 50px -15px',
    overflow: 'hidden',
    zIndex: 1,
    borderRadius: '8px',
  };

  const inputContainerStyle = {
    position: 'relative',
  };

  const inputStyle = {
    outline: 'none',
    border: '2px solid #ffffff',
    margin: '8px 0',
    fontFamily: 'monospace',
    borderRadius: '4px',
    backgroundColor: '#fff',
    padding: '6px',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    width: '250px',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  };

  const submitStyle = {
    position: 'relative',
    display: 'block',
    padding: '8px',
    background: 'linear-gradient(90deg, #243949 0%, #517fa4 100%)',
    color: '#ffffff',
    textShadow: '1px 1px 1px rgba(0, 0, 0, 0.5)',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    fontWeight: '500',
    width: '100%',
    textTransform: 'uppercase',
    overflow: 'hidden',
    marginTop: '8px',
  };

  const footerRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '10px',
    fontSize: '0.8rem',
    fontFamily: 'monospace',
    color: '#c0c0c0',
  };

  const linkSmallStyle = {
    color: '#e0e0e0',
    textDecoration: 'none',
    cursor: 'pointer',
  };

  const signupLinkStyle = {
    color: '#c0c0c0',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    textAlign: 'center',
    fontFamily: 'monospace',
    marginTop: '6px',
  };

  const upStyle = {
    color: '#fff',
    textDecoration: 'none',
    marginLeft: '4px',
  };

  const formTitleStyle = {
    fontSize: '1.25rem',
    lineHeight: '1.75rem',
    fontFamily: 'monospace',
    fontWeight: '600',
    textAlign: 'center',
    color: '#fff',
    textShadow: '1px 1px 1px rgba(0, 0, 0, 0.7)',
    animationDuration: '1.5s',
    overflow: 'hidden',
    transition: '0.12s',
  };

  const title2Style = {
    display: 'block',
    marginTop: '-0.5rem',
    fontSize: '2.1rem',
    fontWeight: '800',
    fontFamily: 'Arial, Helvetica, sans-serif',
    textAlign: 'center',
    WebkitTextStroke: '#fff 0.1rem',
    letterSpacing: '0.2rem',
    color: 'transparent',
    position: 'relative',
    textShadow: '0px 0px 16px #cecece',
  };

  const bgStarsStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: -2,
    backgroundSize: 'cover',
    animation: 'animateBg 50s linear infinite',
  };

  const starStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '4px',
    height: '4px',
    background: '#fff',
    borderRadius: '50%',
    boxShadow:
      '0 0 0 4px rgba(255, 255, 255, 0.1), 0 0 0 8px rgba(255, 255, 255, 0.1), 0 0 20px rgba(255, 255, 255, 0.1)',
    animation: 'animate 3s linear infinite',
  };

  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const navigate = useNavigate();

  async function handlesubmit(e) {
    e.preventDefault();
    let data = { email, password };
    console.log(data);
    const response = await fetch('http://localhost:3000/signin', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const  result = await response.json();
    if(response.ok)
    {
      localStorage.setItem("token",result.token);
      alert("Signin Successfull")
      setIsLoggedIn(true);
      navigate("/");

    }
    else
    {
      alert(result.msg);
    }
    
  }

  function handleForgotPassword() {
    navigate('/forgot-password');
  }

  return (
    <div style={pageStyle}>
      <form onSubmit={handlesubmit} style={formStyle}>
        <div style={formTitleStyle}>
          <span>sign in to your</span>
        </div>
        <div style={title2Style}>
          <span>SPACE</span>
        </div>

        <div style={inputContainerStyle}>
          <input
            onChange={(e) => setemail(e.target.value)}
            placeholder="Email"
            type="email"
            style={inputStyle}
          />
        </div>

        <section style={bgStarsStyle}>
          <span style={starStyle}></span>
          <span style={starStyle}></span>
          <span style={starStyle}></span>
          <span style={starStyle}></span>
        </section>

        <div style={inputContainerStyle}>
          <input
            onChange={(e) => setpassword(e.target.value)}
            placeholder="Password"
            type="password"
            style={inputStyle}
          />
        </div>

        <button style={submitStyle} type="submit">
          <span className="sign-text">Sign in</span>
        </button>

        <div style={footerRowStyle}>
          <span
            style={linkSmallStyle}
            onClick={handleForgotPassword}
          >
            Forgot Password?
          </span>
          <span>
            <a style={linkSmallStyle} href="/signup">
              Sign Up
            </a>
          </span>
        </div>

      </form>
    </div>
  );
};

export default signin;
