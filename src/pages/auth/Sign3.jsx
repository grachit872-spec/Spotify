import Logo from "../../component/Logo"



const Sign3 = () => {


    return (
        <>


<main className="main-container">
            <div className="container  pt-5  pb-4 text-center">
                <Logo />
                <div className="border-top mt-4 mb-3"></div>

                <div className="d-flex align-items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="white" width={20} viewBox="0 0 384 512"><path d="M380.6 81.7c7.9 15.8 1.5 35-14.3 42.9L103.6 256 366.3 387.4c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3l-320-160C6.8 279.2 0 268.1 0 256s6.8-23.2 17.7-28.6l320-160c15.8-7.9 35-1.5 42.9 14.3z" /></svg>
                    <div className="text-white text-start">
                        <div>Step 3 of 3</div>
                        <div>Tell us about yourself</div>
                    </div>
                </div>
            </div>
            <div className="card  p-3">
                <div className="card-body text-light">
                    <input type="checkbox" placeholder="" />
                    <span>I would perfer not to receive marketing message from Spotify</span>
                </div>
            </div>
            <div className="card mt-3 p-3">
                <div className="card-body text-light">
                    <div>
                        <input type="checkbox" placeholder="" />
                        <span>Share my registration data with Spotify's content provders for marketing purposes.</span>
                    </div>
                </div>
            </div>
           
                <p>By clicking on sign-up,you agree to Spotify's <a href="#" className="underline domain">Terms and Conditions of Use</a></p>
                <p>To learn more about how Spotify collects,uses,shares and protects your personal data,please see <a href="#" className="underline domain">Terms and Conditions of Use</a> Spotify's Privacy Policy. </p>
                <div><button className="in-btn mt-4">Sign up</button></div>
                <footer><p className="  sign-footer mt-5 text-gry">This site is protected by reCAPTCHA and the Google <a href="" className="text-gry underline">Privacy Policy</a> and <a href="" className="text-gry">Privacy Policy</a>and <a href="" className="text-gry underline">Terms of Service</a> apply.</p> </footer>
                </main>
        </>

    )
}
export default Sign3