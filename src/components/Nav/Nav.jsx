import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import style from './Nav.module.css'

export default function Nav() {
    return <>

        <nav className="navbar navbar-expand-lg nav-bg">
            <div className="container d-flex justify-content-between align-items-center">
                <div className="wrapper">
                    <NavLink className="nav-link text-uppercase fs-2 text-light" aria-current="page" to={"/"}>Start Framework</NavLink>
                </div>
                <div className="wrapper-btn">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className='nav-link p-0 '>
                                <NavLink className="nav-link  text-uppercase text-light p-2" aria-current="page" to={"/about"}>about</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link  text-uppercase text-light p-2" aria-current="page" to={"/portfolio"}>portfolio</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link  text-uppercase text-light p-2" aria-current="page" to={"/contact"}>contact</NavLink>
                            </li>


                        </ul>

                    </div>
                </div>

            </div>
        </nav>

    </>
}
