import React from 'react';
import Home from './pages/Home';
import './App.css';
/*
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from './layouts/Layout';
import Header from './components/Header';
 */

function App() {
  return (
      <Home />

      /*react-router-dom was not working for me and I didn't have time to troubleshoot it this week
            Leaving this for next week's assignment.*/
    /*
        <BrowserRouter>
            <Routes>
                <Route index element={<Home />} />
            </Routes>
        </BrowserRouter>
    */


  );
}

export default App;
