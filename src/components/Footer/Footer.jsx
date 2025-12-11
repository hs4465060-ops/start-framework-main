import React from 'react'

export default function Footer() {
    return <>
        <div className="main-footer">
            <div className="container-fluid footer">
                <div className="row">
                    <div className="col-md-4">
                        <h3 className='text-capitalize'>LOCATION</h3>
                        <p>2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>
                    </div>

                    <div className="col-md-4 text-center">
                        <h3>AROUND THE WEB</h3>
                        <div className="footer-icons">
                            <i className="fa-brands fa-facebook footer-icon"></i>
                            <i className="fa-brands fa-twitter footer-icon"></i>
                            <i className="fa-brands fa-linkedin footer-icon"></i>
                            <i className="fa-solid fa-globe footer-icon"></i>
                        </div>
                    </div>

                    <div className="col-md-4 text-center">
                        <h3>ABOUT FREELANCER</h3>
                        <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                    </div>

                </div>
            </div>
            <div className="container-fluid footer-2">
                <p className='text-center'>Copyright © Your Website 2021</p>
            </div>
        </div>

    </>
}
