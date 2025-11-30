import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import Products from "../components/Products";

function Home(){
    return (
        <div className={"home"}>
            <section className={"Home-intro"}>
                <div className="grocery-image-container">
                    <img src="https://live.staticflickr.com/1717/24313028679_796328b914_b.jpg"
                         alt="The produce section with many vegetables stacked on top of each other."
                         className="grocery-image"/>
                </div>
                <div className="home-content">
                    <h1><Logo/>Fruity Booty<Logo/></h1>
                    <p>A Treasure Trove of Fruit</p>
                </div>
                <Products />
                <Footer />
            </section>


        </div>
    )
}

export default Home;