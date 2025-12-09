import React from 'react'
import "./features.css"

const Features = () => {
    return (
        <>
            <section className="features-sec" id='Features'>
                <div className="container">
                    <div className="sec-title text-center">
                        <h2 className='fw-bold'>Features</h2>
                        <div className="sub-title mb-1">
                            <span>Check Our </span>
                            <span className='dsc-title '>Features</span>
                        </div>
                    </div>
                    <div className="row gy-5 justify-content-between ">
                        <div className="col-xl-5">
                            <img src="./images/features.svg" alt="Features" className='img-fluid'/>
                        </div>
                        <div className="col-xl-6 d-flex">
                            <div className="row align-self-center gy-4">
                                <div className="col-md-6">
                                    <div className="features-box d-flex align-items-center">
                                        <i className="bi bi-check"></i>
                                        <h3>Eos aspernatur rem</h3>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="features-box d-flex align-items-center">
                                        <i className="bi bi-check"></i>
                                        <h3>Fcilis neque ipsa</h3>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="features-box d-flex align-items-center">
                                        <i className="bi bi-check"></i>
                                        <h3>Volup amet volupt</h3>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="features-box d-flex align-items-center">
                                        <i className="bi bi-check"></i>
                                        <h3>Rerum omins sint</h3>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="features-box d-flex align-items-center">
                                        <i className="bi bi-check"></i>
                                        <h3>Alias possimus</h3>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="features-box d-flex align-items-center">
                                        <i className="bi bi-check"></i>
                                        <h3>Repellendus molli</h3>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Features