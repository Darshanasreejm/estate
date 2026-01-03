import React from 'react';
import './Navbar.css';  // Create this file for component-specific styles
import { testimonialsData } from '../assets/assets';

const Testimonials = () => {
    return (
        <div className='testimonials'>
            <h1>Customer <span className='test'>Testimonials</span></h1>
            <p className='testi-para'>Real Stories from Those Who Found Home<br /> with Us</p>
            <div className="test-desc">
                {testimonialsData.map((testimonial, index) => (
                    <div key={index} className='testimonial-card'>
                        <img src={testimonial.image} alt={testimonial.alt} />
                        <p className='testimonial-text'>{testimonial.text}</p>
                        <div className='testimonial-rating'>
                            {'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}
                        </div>
                        <h3 className='testimonial-name'>{testimonial.name}</h3>
                        <p className='testimonial-title'>{testimonial.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;