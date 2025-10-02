import React, { useState } from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'
import { IoIosMenu } from "react-icons/io";
import { MdOutlineCancel } from "react-icons/md";
import { pic } from "../images/pictures"

const Navbar = () => {
    const [isMobile, setIsMobile] = useState(false)

    const handleButton = () => {
        console.log(isMobile)
        setIsMobile(!isMobile)
    }
    return (
        <nav className='navbar'>
            <Link to="/">
                <img className='logo' src={pic.rhc} alt='img' />
            </Link>
            <ul onClick={() => setIsMobile(false)} className={isMobile ? 'nav_links_mobile' : 'nav_links'}>
                <Link to="/" className='home'>
                    <li>
                        {/* Home */}
                        Acceuil

                    </li>
                </Link>
                <Link to="/about" className='about'>
                    <li>
                        {/* About */}
                        À propos de nous
                    </li>
                </Link>
                {/* <Link to="/skills" className='skills'>
                    <li>Skills</li>
                </Link> */}
                <Link to="/contact" className='contact'>
                    <li>
                        {/* Contact */}
                        Contactez-nous
                    </li>
                </Link>
                <Link to="/donation" className='donation'>
                    <li>
                        {/* Sign Up */}
                        {/* Donate */}
                        Faire un don

                    </li>
                </Link>
            </ul>
            <button onClick={handleButton} className='mobile-menu-icon'>
                {isMobile ? <MdOutlineCancel /> : <IoIosMenu />}
            </button>
        </nav>
    )
}

export default Navbar