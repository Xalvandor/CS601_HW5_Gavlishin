import React from 'react';
import './Footer.css';
import Logo from "./Logo";

function Footer(){
    // shows the peach logo, the company name and the assignment name as the footer
    return (
        <footer className="footer">
            <p><Logo />Fruity Booty<Logo /></p>
            <p>CS601 HW5 Gavlishin</p>
        </footer>
    );
}

export default Footer;