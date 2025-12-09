import "./contact.css"


const Contact = () => {
    return (
        <>
            <section className="contact-sec" id="Contact">
                <div className="container">
                    <div className="sec-title text-center mb-5">
                        <h2 className='fw-bold'>Contact</h2>
                        <div className="sub-title">
                            <span>Need Help?</span>
                            <span className='dsc-title'> Contact Us</span>
                        </div>
                    </div>
                    <div className="row gy-4">
                        <div className="col-lg-4">
                            <div className="info-item">
                                <i class="bi bi-geo-alt flex-shrink-0"></i>
                                <div>
                                    <h3>Address</h3>
                                    <p>A108 Adam Street, New York, NY 535022</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <i class="bi bi-telephone flex-shrink-0"></i>
                                <div>
                                    <h3>Call Us</h3>
                                    <p>+1 5589 55488 455</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <i class="bi bi-telephone flex-shrink-0"></i>
                                <div>
                                    <h3>Email Us</h3>
                                    <p>info@example.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <form action="forms">
                                <div className="row gy-4">
                                    <div className="col-md-6">
                                        <input type="text" name="name" className="form-control" placeholder="Your Name" required/>
                                    </div>
                                    <div className="col-md-6">
                                        <input type="email" name="email" className="form-control" placeholder="Your Email" required/>
                                    </div>
                                    <div className="col-md-12">
                                        <input type="text" name="subject" className="form-control" placeholder="Subject" required/>
                                    </div>
                                    <div className="col-md-12">
                                        <textarea name="massage" className="form-control"  rows={6} placeholder="Message" required></textarea>
                                    </div>
                                    <div className="col-md-12 text-center">
                                        <div className="loading">Loading</div>
                                        <div className="error-message"></div>
                                        <div className="sent-message">Your message has been sent. Thank you!</div>
                                        <button type="submit" className="send-btn">Send Message</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Contact