import React from 'react'
import { pic } from '../images/pictures'
import "./home.css"
import HomeSectionOne from './sections/HomeSectionOne'
import HomeSectionTwo from './sections/HomeSectionTwo'
import HomeSectionThree from './sections/HomeSectionThree'
import Footer from '../footer/Footer'
const Home = () => {
    return (
        <div>
            <div className='home_container'>
                <img src={pic.imageReh} alt='main_img' className='img_background' />


            </div>
            <HomeSectionOne />
            <HomeSectionTwo />
            {/* <HomeSectionThree /> */}
            {/* <Footer /> */}
        </div>


    )
}

export default Home