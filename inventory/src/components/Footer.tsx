import React from 'react';
import './Footer.css';
import Logo from "./Logo";

function Footer(){
    return (
        <footer className="footer">
            <p><Logo />Fruity Booty<Logo /></p>
            <p>CS601 HW5 Gavlishin</p>
        </footer>
    );
}

export default Footer;