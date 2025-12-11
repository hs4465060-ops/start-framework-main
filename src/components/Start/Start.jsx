import React from 'react'
import logo from '../../assets/avatar.svg'
export default function Start() {
    return <>
        <div className="container-fluid ">
            <div className="row">
                <div className="start-home d-flex justify-content-center align-items-center min-vh-100">
                    <div className="start-homee d-flex flex-column justify-content-center align-items-center">
                        <img src={logo} alt="" className='mb-3' />
                        <h2 class="text-uppercase mb-3 fs-1 fw-bolder text-light">start Framework</h2>

                        <div className="d-flex align-items-center justify-content-center mb-3">

                            <div className="line me-3" style={{ backgroundColor: 'white' }} />

                            <i className="fa-solid fa-star text-light" />

                            <div className="line ms-3" style={{ backgroundColor: 'white' }} />


                        </div>
                        <div className='text-light'>Graphic Artist - Web Designer - Illustrator</div>
                    </div>
                </div>

            </div>
        </div>

    </>
}
