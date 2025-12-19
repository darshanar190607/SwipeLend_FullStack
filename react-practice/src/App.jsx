import React from 'react'
import {useState,useEffect} from 'react'
import Header from './components/Header'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Home from './Pages/Home'
import About from './Pages/About'
import Signup from './Pages/signup'
import Signin from './Pages/signin'
import Verify from './Pages/verifyOtp'
import ForgotPassword from './Pages/ForgotPassword'
import ResetPassword from './Pages/ResetPassword'
import Product from './Pages/Product'
import Cart from "./Pages/Cart"
function App(){
   const [isLoggedIn, setIsLoggedIn] = useState(false);
     const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);
  return (  
    <>
    <BrowserRouter>
    <Header cart={cart} setShowCart={setShowCart}/>
      {/* {showCart ? (
        <Cart cart={cart} setCart={setCart} />
      ) : (
        <Product cart={cart} setCart={setCart} />
      )}  */}
    <Routes>
      <Route path="/" element={<Home isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/signin" element={<Signin setIsLoggedIn={setIsLoggedIn}/>}/>
      <Route path="/product" element={<Product cart={cart} setCart={setCart}/>}/>
      <Route path="/verifyOtp" element={<Verify/>}/>
      <Route path="/forgot-password" element={<ForgotPassword/>}/>
      <Route path="/reset-password" element={<ResetPassword/>}/>
      <Route path="/product" element={<Product/>}/>
       <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
    </Routes>
    </BrowserRouter>
    </>  
  
  )
}

export default App
