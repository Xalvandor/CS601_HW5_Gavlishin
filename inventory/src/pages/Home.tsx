import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home(){
    return (
        <div className={"home"}>
            <section className={"Home-intro"}>
                <img src="https://live.staticflickr.com/1717/24313028679_796328b914_b.jpg"
                     alt="The produce section with many vegetables stacked on top of each other."
                     className="grocery-image"/>
                <div className="home-content">
                    <h2>Grocery Store</h2>
                    <p>The place for all your grocery needs.</p>
                    <img src="logo.svg" alt="The red apple logo"/>
                </div>
            </section>


        </div>
    )
}

export default Home;