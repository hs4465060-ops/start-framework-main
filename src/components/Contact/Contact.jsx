import React, { useState } from 'react'

export default function Contact() {

    const [name, setName] = useState("");
    const [age, setAge] = useState(0);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return <>
        <h2 className="text-uppercase mb-3 fs-1 fw-bolder text-center pt-3">contact component</h2>
        <div className="d-flex align-items-center justify-content-center mb-3">
            <div className="line me-3" style={{ backgroundColor: 'rgb(44, 62, 80)' }} />
            <i className="fa-solid fa-star" />
            <div className="line ms-3" style={{ backgroundColor: 'rgb(44, 62, 80)' }} />
        </div>



        <form action="" className='w-50 mx-auto mt-5 p-3'>
            <div className="mb-3 position-relative">

                <label className={`animated-label ${name.length > 0 ? "show" : ""}`} >
                    userName :
                </label>

                <input type="text" className="form-control border-0 border-bottom py-3" placeholder="userName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="mb-3 position-relative">

                <label className={`animated-label ${age.length > 0 ? "show" : ""}`} >
                    userAge :
                </label>

                <input type="number" className="form-control border-0 border-bottom py-3" placeholder="userAge"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />
            </div>

            <div className="mb-3 position-relative">

                <label className={`animated-label ${email.length > 0 ? "show" : ""}`} >
                    userEmail :
                </label>

                <input type="text" className="form-control border-0 border-bottom py-3" placeholder="userName"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="mb-3 position-relative">

                <label className={`animated-label ${password.length > 0 ? "show" : ""}`} >
                    userPassword :
                </label>

                <input type="text" className="form-control border-0 border-bottom py-3" placeholder="userName"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>


            <button _ngcontent-efr-c16 className="btn mt-4 text-white" style={{ backgroundColor: '#1abc9c' }}> send Message </button>

        </form>



    </>
}
