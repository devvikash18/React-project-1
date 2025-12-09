import "./pricing.css"

const Pricing = () => {
    return (
        <>
            <section className="pricing-sec" id="Pricing">
                <div className="container">
                    <div className="sec-title text-center mb-5">
                        <h2 className='fw-bold'>Pricing</h2>
                        <div className="sub-title">
                            <span>Check Our </span>
                            <span className='dsc-title '>Pricing</span>
                        </div>
                    </div>
                    <div className="row gy-4">
                        <div className="col-lg-3 col-md-6">
                            <div className="pricing-item">
                                <h3 className="item-title"
                                style={{color:" #20c997"}}>Free Plan</h3>
                                <div className="price">
                                    <sup>$</sup> 0
                                    <span> / mo</span>
                                </div>
                                <div className="icon py-3">
                                    <i className="bi bi-box" style={{color:" #20c997"}}></i>
                                </div>
                                <ul>
                                    <li>Aida dere</li>
                                    <li>Nec feugiat nisl</li>
                                    <li>Nulla at volupat dola</li>
                                    <li className="na">Pharetara massa</li>
                                    <li className="na">Massa ultricies mi</li>
                                </ul>
                                <a href="#" className="btn-buy">Buy Now</a>
                            </div>
                        </div>
                         <div className="col-lg-3 col-md-6">
                            <div className="pricing-item">
                                <h3 className="item-title"
                                 style={{color: "#0dcaf0"}}>Starter Plan</h3>
                                <div className="price">
                                    <sup>$</sup> 19
                                    <span> / mo</span>
                                </div>
                                <div className="icon py-3">
                                    <i className="bi bi-send" style={{color: "#0dcaf0"}} ></i>
                                </div>
                                <ul>
                                    <li>Aida dere</li>
                                    <li>Nec feugiat nisl</li>
                                    <li>Nulla at volupat dola</li>
                                    <li>Pharetara massa</li>
                                    <li className="na">Massa ultricies mi</li>
                                </ul>
                                <a href="#" className="btn-buy">Buy Now</a>
                            </div>
                        </div>
                         <div className="col-lg-3 col-md-6">
                            <div className="pricing-item">
                                <h3 className="item-title" style={{color: "#FD7E14"}}>Bussiness Plan</h3>
                                <div className="price">
                                    <sup>$</sup> 29
                                    <span> / mo</span>
                                </div>
                                <div className="icon py-3">
                                    <i className="bi bi-airplane" style={{color: "#FD7E14"}}></i>
                                </div>
                                <ul>
                                    <li>Aida dere</li>
                                    <li>Nec feugiat nisl</li>
                                    <li>Nulla at volupat dola</li>
                                    <li>Pharetara massa</li>
                                    <li>Massa ultricies mi</li>
                                </ul>
                                <a href="#" className="btn-buy">Buy Now</a>
                            </div>
                        </div>
                         <div className="col-lg-3 col-md-6">
                            <div className="pricing-item">
                                <h3 className="item-title" style={{color: "#0D6EFD"}}>Free Plan</h3>
                                <div className="price">
                                    <sup>$</sup> 49
                                    <span> / mo</span>
                                </div>
                                <div className="icon py-3">
                                    <i className="bi bi-rocket" style={{color: "#0D6EFD"}}></i>
                                </div>
                                <ul>
                                    <li>Aida dere</li>
                                    <li>Nec feugiat nisl</li>
                                    <li>Nulla at volupat dola</li>
                                    <li>Pharetara massa</li>
                                    <li>Massa ultricies mi</li>
                                </ul>
                                <a href="#" className="btn-buy">Buy Now</a>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

        </>
    )
}

export default Pricing