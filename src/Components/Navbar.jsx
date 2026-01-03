import React from 'react';
import { assets } from '../assets/assets';
import './Navbar.css';
const Navbar=()=>{
    return (
        <div className='nav'>
            <div className="nav-img">
                <img src={assets.logo} alt=" "/>
            
            <ul>
                <div className="nav-items">
                                <a href='/'>Home</a>
                                    <a href='/'>About</a>
                                        <a href='/'>Projects</a>
                                            <a href='/'>Testimonials</a>
                </div>
            </ul>
            <button className='signup-btn'>Sign up</button>
            </div>


        </div>
    )
}
export default Navbar;