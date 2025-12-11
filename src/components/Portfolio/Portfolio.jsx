import React, { useState } from 'react';

export default function Portfolio() {
    const [selectedImg, setSelectedImg] = useState(null);

    const images = [
        "https://routeegy.github.io/startFramework/assets/images/poert1.png",
        "https://routeegy.github.io/startFramework/assets/images/port2.png",
        "https://routeegy.github.io/startFramework/assets/images/port3.png",
        "https://routeegy.github.io/startFramework/assets/images/poert1.png",
        "https://routeegy.github.io/startFramework/assets/images/port2.png",
        "https://routeegy.github.io/startFramework/assets/images/port3.png",
    ];

    return (
        <>
            <h2 className="text-uppercase mb-3 fs-1 fw-bolder text-center mt-5">Portfolio Component</h2>
            <div className="d-flex align-items-center justify-content-center mb-3">
                <div className="line me-3" style={{ backgroundColor: 'rgb(44, 62, 80)' }} />
                <i className="fa-solid fa-star" />
                <div className="line ms-3" style={{ backgroundColor: 'rgb(44, 62, 80)' }} />
            </div>

            <div className="container min-vh-100">
                <div className="row g-3">
                    {images.map((src, index) => (
                        <div className="col-md-4 px-4 mt-5" key={index} onClick={() => setSelectedImg(src)}>
                            <div className="portfolio-img position-relative">
                                <img src={src} alt="" className='w-100 rounded rounded-3' />
                                <div className="layout d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100"
                                    onMouseEnter={e => e.currentTarget.style.opacity = 1}
                                    onMouseLeave={e => e.currentTarget.style.opacity = 0}
                                >
                                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {selectedImg && (
                <div className="modal d-flex justify-content-center align-items-center"
                    style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 1000 }}
                    onClick={() => setSelectedImg(null)}
                >
                    <img src={selectedImg} alt="Preview" className="img-fluid rounded"
                        style={{ maxHeight: '90%', maxWidth: '90%' }} />
                </div>
            )}
        </>
    );
}
