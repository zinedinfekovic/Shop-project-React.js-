import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Sidebar, Footer } from './components';

import styled from 'styled-components';

function App() {
  return (
    <Router>
      <Navbar></Navbar>
      <Sidebar></Sidebar>
      <Routes>
        <Route path='/' element={<Home />}></Route>
      </Routes>
      <Footer></Footer>
    </Router>
  );
}

export default App;
