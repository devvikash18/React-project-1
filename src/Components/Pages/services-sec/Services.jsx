import React from 'react'
import "./services.css"

const Services = () => {
    return (
        <>
            <section className="services-sec" id='Services'>
                <div className="container">
                    <div className="sec-title text-center mb-5">
                        <h2 className='fw-bold'>Services</h2>
                        <div className="sub-title">
                            <span>Check Our </span>
                            <span className='dsc-title '>Services</span>
                        </div>
                    </div>
                    <div className="row gy-4">
                        <div className="col-lg-4 col-md-6">
                            <div className="services-item position-relative">
                                <div className="icon">
                                    <i className="bi bi-activity"></i>
                                </div>
                                <a href="service-details.html" className="streched-link">
                                    <h3>Nesciunt Mete</h3>
                                </a>
                                <p>Provident nihil minus qui consequatur non omnis maiores. Eos accusantium minus dolores iure perferendis tempore et consequatur.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="services-item position-relative">
                                <div className="icon">
                                    <i className="bi bi-broadcast "></i>
                                </div>
                                <a href="service-details.html" className="streched-link">
                                    <h3>Eosle Commodi</h3>
                                </a>
                                <p>Ut autem aut autem non a. Sint sint sit facilis nam iusto sint. Libero corrupti neque eum hic non ut nesciunt dolorem.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="services-item position-relative">
                                <div className="icon">
                                    <i className="bi bi-easel"></i>
                                </div>
                                <a href="service-details.html" className="streched-link">
                                    <h3>Ledo Markt</h3>
                                </a>
                                <p>Ut excepturi voluptatem nisi sed. Quidem fuga consequatur. Minus ea aut. Vel qui id voluptas adipisci eos earum corrupti.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="services-item position-relative">
                                <div className="icon">
                                    <i className="bi bi-bounding-box-circles"></i>
                                </div>
                                <a href="service-details.html" className="streched-link">
                                    <h3>Asperiores Commodit</h3>
                                </a>
                                <p>Non et temporibus minus omnis sed dolor esse consequatur. Cupiditate sed error ea fuga sit provident adipisci neque.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="services-item position-relative">
                                <div className="icon">
                                    <i className="bi bi-calendar4-week"></i>
                                </div>
                                <a href="service-details.html" className="streched-link">
                                    <h3>Velit Doloremque</h3>
                                </a>
                                <p>Cumque et suscipit saepe. Est maiores autem enim facilis ut aut ipsam corporis aut. Sed animi at autem alias eius labore.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="services-item position-relative">
                                <div className="icon">
                                    <i className="bi bi-chat-square-text"></i>
                                </div>
                                <a href="service-details.html" className="streched-link">
                                    <h3>Dolori Architecto</h3>
                                </a>
                                <p>Hic molestias ea quibusdam eos. Fugiat enim doloremque aut neque non et debitis iure. Corrupti recusandae ducimus enim.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

        </>
    )
}

export default Services