import React from 'react';
// import { Link } from "react-router-dom";
import './Header.css';
import Logo from './Logo';


function Header(){

    return (
        <header className="header">
            <div className="grocery-image-container">
                <img src="https://live.staticflickr.com/1717/24313028679_796328b914_b.jpg"
                     alt="The produce section with many vegetables stacked on top of each other."
                     className="grocery-image"/>
            </div>
            <div className="home-content">
                <h1><Logo/>Fruity Booty<Logo/></h1>
                <p>A Treasure Trove of Fruit</p>
            </div>
            <nav className='nav'>

                {/*<Link to='/'>Home</Link>*/}
                {/*<NavLink to='/products'>Products</NavLink>*/}
            </nav>
        </header>
    )
}

export default Header;