import React from 'react';
//import {BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from './layouts/Layout';
import Home from './pages/Home';
import Header from './components/Header';
import './App.css';

function App() {
  return (
      <Home />

      /*
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<Layout />}>
          <Route index element={<Home />} />

        </Route>
      </Routes>
    </BrowserRouter>

       */
  );
}

export default App;
