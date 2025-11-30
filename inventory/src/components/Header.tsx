import React from 'react';
import { NavLink } from "react-router-dom";
import './Header.css';
import Logo from './Logo';


function Header(){
    // const [isMenuOpen, setIsMenuOpen] = useState(false);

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
                {/*
                <NavLink to='/home'>Home</NavLink>
                <NavLink to='/products'>Products</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/contact'>Contact</NavLink>
*/}
            </nav>
        </header>
    )
}

export default Header;