import Logo from "../../component/Logo";


const Sign2 = () => {
    return (
        <>
            <main className="main-container">
                <div className="container  pt-5  pb-4 text-center ">
                    <Logo />
                    <div className="border-top mt-4 mb-3"></div>

                    <div className="d-flex  gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="white" width={20} viewBox="0 0 384 512"><path d="M380.6 81.7c7.9 15.8 1.5 35-14.3 42.9L103.6 256 366.3 387.4c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3l-320-160C6.8 279.2 0 268.1 0 256s6.8-23.2 17.7-28.6l320-160c15.8-7.9 35-1.5 42.9 14.3z" /></svg>
                        <div className="text-white">
                            <div>Step 2 of 3</div>
                            <div>Tell us about yourself</div>
                        </div>
                    </div>

                    <div className="outer">
                        <p>Name</p>
                        <p>This Name will appear on your profile</p>
                        <input type="text" className="text-white" placeholder="" />
                        <p>Date of Birth</p>
                        <p>Why use your date of birth? <a href="" className="underline">Learn more.</a> </p>
                        <div className="d-flex gap-2">

                            <input type="number" className="text-light px-4 " id="year" name="year" min="1900" max="2025" placeholder="YYY" />
                         
                         
                            <select name="Month" className="px-4  bg-transparent text-secondary" id="Month">
                                <option value="Month">Month</option>
                                <option value="Jan">Jan</option>
                                <option value="Feb">Feb</option>
                                <option value="Mar">Mar</option>
                                <option value="Apr">Apr</option>
                                <option value="May">May</option>
                                <option value="Jun">Jun</option>
                                <option value="Jul">Jul</option>
                                <option value="Aug">Aug</option>
                                <option value="Sep">Sep</option>

                            </select>

                            <input type="number" className="text-light px-4 " id="days" name="days" min="1" max="31" placeholder="DD" />

                        </div>


                        <b className="text-light">Gender</b>
                        <p>We use your gender to help personalize our content recommendations and ads for you.</p>


                        <ul className="text-light gap-5   d-flex list-unstyled">
                            <li> <input type="radio" />   Man</li>
                            <li>  <input type="radio" />  Women</li>
                            <li> <input type="radio" />  Non-binary</li>
                        </ul>
                        <ul className="text-light gap-5 d-flex list-unstyled">
                            <li> <input type="radio" /> Something else</li>
                            <li> <input type="radio" />  Perfer not to say</li>
                        </ul>




                        <div><button className="in-btn mt-4">Next</button></div>

                    </div>
                    <footer><p className=" sign-footer  text-gry mt-5">This site is protected by reCAPTCHA and the Google <a href="" className="text-gry underline">Privacy Policy</a> and <a href="" className="text-gry">Privacy Policy</a>and <a href="" className="text-gry underline">Terms of Service</a> apply.</p> </footer>
                </div>

            </main>

        </>
    )
}
export default Sign2;