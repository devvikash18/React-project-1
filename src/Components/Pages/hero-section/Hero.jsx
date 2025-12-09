
import React from "react";
import "./hero.css";

const Hero = () => {
  return (
    <section className="hero" id="Home">
      <div className="container">
        <div className="row gy-5 align-items-center ">
          <div className="col-12 col-lg-6  d-flex flex-column justify-content-center">
            <h2>eStartup</h2>
            <p>Sed autem laudantium dolores. Voluptatem itaque ea consequatur eveniet.
              Eum quas beatae cumque eum quaerat.</p>

            <div className="d-flex">
              <a href="#about" className="btn-get-started">Get Started</a>
              <a href="https://www.youtube.com/watch?v=Y7f98aduVJ8" className="btn-watch-video d-flex align-items-center">
                <i className="ri-play-circle-line"></i>
                <span>Watch Video</span>
              </a>
            </div>
          </div>
          <div className="col-12 col-lg-6 text-center">
            <div className="hero-banner">
              <img src="./images/hero.png" alt="Hero" className="img-fluid hero-img" />
            </div>
          </div>
        </div>
        <div className="row gy-4 icon-boxes mt-5">
          <div className="col-xl-3 col-md-6">
            <div className="icon-box">
              <div className="icon"><i className="bi bi-easel"></i></div>
              <h4><a href="">Lorem Ipsum</a></h4>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="icon-box">
              <div className="icon"><i className="bi bi-gem"></i></div>
              <h4><a href="">Set ut perspiciatis</a></h4>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="icon-box">
              <div className="icon"><i className="bi bi-geo-alt"></i></div>
              <h4><a href="">Magni Dolores</a></h4>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="icon-box">
              <div className="icon"><i className="bi bi-command"></i></div>
              <h4><a href="">Nemo enim</a></h4>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
