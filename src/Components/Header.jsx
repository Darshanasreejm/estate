import React from 'react';
import './Navbar.css'


const Header=()=> {
    return (
        <div className='header'>
            <div>
                <h2>Explore Homes that<br/> fit your Dreams</h2>
                <button className='h-btn'>
                    <a href="/">Projects</a>
                </button>
                <button className='h-btn'>
                    <a href="/">Contact Us</a>
                </button>
                
            </div>
           

        </div>
    );
}
export default Header;