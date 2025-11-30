import React from 'react';
//import { Link } from 'react-router-dom';
import './Home.css';
import Footer from '../components/Footer';
import Products from "../components/Products";
import Header from "../components/Header";

// displays header, list of products, and footer on the home page
function Home(){
    return (
        <div className={"home"}>
            <section className={"Home-intro"}>
                <Header />
                <Products />
                <Footer />
            </section>
        </div>
    )
}

export default Home;