import "./about.css"
import React from "react";


export const About = () => {
    return (
        <>
            <section className="About-sec" id="About">
                <div className="container">
                    <div className="row gy-4">
                        <div className="col-lg-6 content">
                            <p className="about">Who We Are</p>
                            <h3 className="a-title">Unleashing Potential with Creative Strategy</h3>
                            <p className="fest fst-italic">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
                                magna aliqua.
                            </p>
                            <ul className="ps-0">
                                <li> <i className="ri-checkbox-circle-line"></i>
                                    <span>Ullamco laboris nisi ut aliquip ex ea commodo consequat.</span>
                                </li>
                                <li> <i className="ri-checkbox-circle-line"></i>
                                    <span>Duis aute irure dolor in reprehenderit in voluptate velit.</span>
                                </li>
                                <li> <i className="ri-checkbox-circle-line"></i>
                                    <span>Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.</span>
                                </li>
                            </ul>
                            <a href="#" className="read-more">
                                <span>Read More</span>
                                <i className="ri-arrow-right-long-fill ms-2 mt-1"></i>
                            </a>
                        </div>

                        <div className="company-images col-6">
                            <div className="row g-4">
                                <div className="col-6">
                                    <img src="/images/company-1.jpg" className="img-fluid hero-img" alt="Image 1" />
                                </div>

                                <div className="col-6 d-flex flex-column gap-3">
                                    <img src="/images/company-2.jpg" className="img-fluid hero-img" alt="Image 2" />
                                    <img src="/images/company-3.jpg" className="img-fluid hero-img" alt="Image 3" />
                                </div>

                            </div>
                        </div>


                    </div>
                </div>
            </section>
        </>
    )
}

export default About;
