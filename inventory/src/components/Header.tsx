import React from 'react';
import { NavLink } from "react-router-dom";
import './Header.css';
import Logo from './Logo';


function Header(){
    // const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="header">
            <div className="logo-container">
                <Logo />
                <span className = "brand=name">Grocery Store</span>
            </div>
            <nav className='nav'>
                <NavLink to='/home'>Home</NavLink>
                <NavLink to='/products'>Products</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/contact'>Contact</NavLink>
            </nav>
        </header>
    )
}

export default Header;