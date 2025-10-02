import React from 'react'
import './Footer.css'
import { pic } from '../images/pictures'
import { NavLink } from 'react-router-dom'


function Footer() {
    const date = new Date()
    return (
        <div className='footer'>
            {/* <div className='footer-title'>
                <p>Rehoboth Healing center </p>
                <p>{date.getFullYear()} <br />{date.getMonth() + 1}</p>
            </div> */}
            <div className='footer-all-sections'>
                <div className='footer-one'>
                    <img src={pic.rhc} alt="rhc" />
                    <p>Contactez nous</p>
                    <p>rehobothhealingcenter@gmail.com</p>
                    <p>{date.getFullYear()} Rehoboth Healing Center</p>
                </div>
                <div className='footer-two'>
                    <p id='liens'>Liens</p>
                    <NavLink className="acti" to="/about"> <p> Apropos de nous</p></NavLink>
                    <NavLink className="acti" to="/events"><p>Evenement</p></NavLink>
                    <NavLink className="acti" to="/contact">  <p>Contactez-nous</p></NavLink>
                </div>
                <div className='footer-three'>
                    <p id='liens'>Connectez</p>
                    <NavLink className="acti" to="/about"> <p>Facebook</p></NavLink>
                    <NavLink className="acti" to="/events"><p>Youtube</p></NavLink>

                </div>

            </div>


        </div>
    )
}

export default Footer