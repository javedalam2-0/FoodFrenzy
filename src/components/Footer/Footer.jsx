import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
           <h2>FoodFrenzy</h2>
            <p>FoodFranzy brings you the freshest and tastiest fast food made with love. From crispy fries to juicy burgers, we serve happiness in every bite. Quick service, great flavor, and pure satisfaction — that’s FoodFranzy! 🍔🍟</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delevery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91-000-000-0000</li>
                <li>contact@foodfrenzy</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className='footer-copyright'>Copyright 2025 © FoodFrenzy.com - All Right Reserved</p>
    </div>
  )
}

export default Footer
