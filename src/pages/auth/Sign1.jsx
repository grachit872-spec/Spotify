import Logo from "../../component/Logo";




const Sign1 = () => {
    return (
        <>
        <main className="main-container">
            <div className="container pt-5  pb-4 text-center">

                <Logo />
                <div className="border-top mt-4 mb-3"></div>
                <div className="d-flex align-items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="white" width={20} viewBox="0 0 384 512"><path d="M380.6 81.7c7.9 15.8 1.5 35-14.3 42.9L103.6 256 366.3 387.4c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3l-320-160C6.8 279.2 0 268.1 0 256s6.8-23.2 17.7-28.6l320-160c15.8-7.9 35-1.5 42.9 14.3z" /></svg>
                <div className="text-white">
                    <div>Step 1 of 3</div>
                    <div>Tell us about yourself</div>
                </div>
            </div>
            </div>
            <div className="outer">
                <h6 className="text-light">Password</h6>
                <input type="" placeholder="" />

            </div>
            <p>Your password must contain at least</p>
            <ul className="text-light list-unstyled ">
            <li> <input type="radio"  /> 1 letter</li>
                <li><input type="radio"  />1 number or special character (example:#!&)</li>
                <li><input type="radio"  />10 characters</li>
            </ul>
            <div><button className="in-btn mt-4">Next</button></div>
            <footer><p className="  sign-footer text-gry mt-5">This site is protected by reCAPTCHA and the Google <a href="" className="text-gry underline">Privacy Policy</a> and <a href="" className="text-gry">Privacy Policy</a>and <a href="" className="text-gry underline">Terms of Service</a> apply.</p> </footer>
            </main>


        </>
    )
}
export default Sign1;