import React from 'react';
import './Navbar.css'
import { assets } from '../assets/assets';

const About=()=>{
    return(
        <div className='about'>
         <h1>About <span className='underlinetxt'>Our Brand</span></h1>
            <p className='para'>Passionate About Properties, Dedicated to <br/>Your Vision</p>
           <div className="about-img">
            <img src={assets.brand_img} alt=""/>
            <div className="des">
                <div className="des1">
                    <p>10+</p>
                    <p>Years Of Excelence</p>
                </div>
                <div className="des1">
                    <p>12+</p>
                    <p>Projects Completed</p>
                </div>
                <div className="des1">
                    <p>20+</p>
                    <p>Mn.Sq.Ft.Delivered</p>
                </div>
                <div className="des1">
                    <p>25+</p>
                    <p>Ongoing Projects</p>
                </div>

               <button className='bottom-btn'>Learn More About Us</button>
            </div>
            
           </div>
        </div>

    )
}
export default About;