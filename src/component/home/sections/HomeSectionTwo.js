import React from 'react'
import "./HomeSectionTwo.css"
import { pic } from "../../images/pictures"
const HomeSectionTwo = () => {
    return (
        <div className='container_two'>
            <div className='section_two'>
                <div className='container_card'>
                    <div className='container_img_card'>
                        <p>Nos leaders</p>
                        <img src={pic.welcome} alt='appotles' />
                        <p>Appotre Zephirin & Pastor Marie Rose </p>
                        <p className='church_name'>
                            Eglise Rehoboth Healing Center
                        </p>
                    </div>
                </div>

                <div className='container_schedule'>
                    <div><p className='container_schedule_houry'>Horaire de culte</p></div>
                    <div className='service'>
                        <div className='service_service_service'>
                            <div> <p className='service_service'>Services</p></div>
                            <div className='service_timing'>
                                <p>Vendredi</p>
                                <p>Louange: 7pm - 8pm45</p>
                                <div className='draw_line'></div>
                                <p>Dimanche</p>
                                <p>Matin: 10am - 12pm</p>
                            </div>
                        </div>
                    </div>

                    <div className='draw_line_end'></div>
                    <div className='prayer_online'>
                        <div>
                            <p className='service_prayer'>Prière en ligne</p>
                        </div>
                        <div>
                            <div className='service_timing'>
                                <p></p>
                                <p>Mardi - Mercredi</p>
                                <p>Soirée: 6:00-7:00 AM CST</p>
                                {/* <div className='draw_line'></div> */}

                            </div>
                        </div>
                    </div>
                    <div className='draw_line_end'></div>
                    <div className='prayer_online'>
                        <div>
                            <p className='service_in_person'>Prière en personne</p>
                        </div>
                        <div>
                            <div className='service_timing'>
                                <p></p>
                                <p>Jeudi</p>
                                <p>Prière: 10:00 AM - 6:00 PM CST</p>
                                <div className='draw_line'></div>
                                <p>Samedi</p>
                                <p>Prière: 10:00 AM - 6:00 PM CST</p>
                            </div>
                        </div>

                    </div>
                    <div className='get_in_touch'>
                        <p>Numéro tél: +139244432</p>
                        <p>Code: 9483939#</p>
                    </div>
                </div>
            </div >
        </div >
    )
}

export default HomeSectionTwo