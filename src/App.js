import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Sidebar, Footer } from './components';
import styled from 'styled-components';
import {
  Home,
  Products,
  SingleProduct,
  About,
  Cart,
  Error,
  Checkout,
  PrivateRoute,
  Contact,
} from './pages';

function App() {
  return (
    <Router>
      <Navbar></Navbar>
      <Sidebar></Sidebar>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/singleproduct' element={<SingleProduct />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/cart' element={<Cart />}></Route>
        <Route path='/error' element={<Error />}></Route>
        <Route path='/checkout' element={<Checkout />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/privateroute' element={<PrivateRoute />}></Route>
      </Routes>
      <Footer></Footer>
    </Router>
  );
}

export default App;
