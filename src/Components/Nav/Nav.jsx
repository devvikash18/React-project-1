import React from 'react'
import './Nav.css'

const Nav = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm my-navbar fixed-top">
                <div className="container">
                    <a className="navbar-brand fw-bold" href="#">
                        <h1 className='nav-logo'>
                            <span>e</span>Startup
                        </h1>
                    </a>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <a className="nav-link active" href="#Home">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#About">About</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#Services">Services</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#Features">Features</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#Pricing">Pricing</a>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#"id="moreDropdown" 
                                role="button" data-bs-toggle="dropdown" aria-expanded="false" >
                                    Dropdown
                                </a>
                                <ul className="dropdown-menu" aria-labelledby="moreDropdown">
                                    <li><a className="dropdown-item" href="#">Dropdown1</a></li>
                                    <li><a className="dropdown-item" href="#">Dropdown2</a></li>
                                    <li><a className="dropdown-item" href="#">Dropdown3</a></li>
                                    <li><a className="dropdown-item" href="#">Dropdown4</a></li>
                                </ul>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Contact</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Nav
