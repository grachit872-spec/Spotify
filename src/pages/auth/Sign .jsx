import { useState } from "react";
import Logo from "../../component/Logo";
import axios from "axios";


const Sign = () => {


    const [email, setEmail] = useState("")
    const [error, setError] = useState("")
    const [disabled, setDisabled] = useState(true)
    const [success, setSuccess] = useState("")



    const checkUser = async () => {
        setError("")
        setSuccess("")  
        try {
            if (!email) {
                setError("Please Enter Your Email")
                return false
            }

            const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!regex.test(email)) {
                return false
            }

            var response = await axios.post("http://127.0.0.1:4000/auth/checkEmail", {
                email, action: "register"
            })
            response = response.data

            setSuccess(response.message)
            setDisabled(false)
            console.log("response", response);


        } catch (error) {
            setDisabled(true)

            setError(error?.response?.data?.message || "Server Error")
            // console.log("error", error.response.data.message);

        }

    }



    return (
        <>
            {/* <div className="bg-log"> */}
            <main className="main-container  text-center">
                <div className="container pt-5  pb-4">

                    <Logo />
                    <h1 className="sign-wait text-light fw-bold">Sign up to Starting listening</h1>

                    <div className="outer">
                        <h6 className="text-light    mt-5">Email address</h6>
                        <input type="text" className={`text-light ${success && 'border-success'} ${error && 'border-danger'}`} onKeyUp={(e) => { setEmail(e.target.value), checkUser() }} placeholder="name@domain.com" />
                        {error && <div className="text-danger">{error} </div>}
                        {success && <div className="text-success">{success} </div>}
                        <p className="mt-2"> <a href="#" className="underline domain">Use phone number instead</a></p>
                    </div>


                    <div><button disabled={disabled ?? false} className={`in-btn mt-4 ${disabled ? "bg-secondary" : ""}`}> Next</button></div>
                    <div className="hr-1">
                        <hr />
                        or
                        <hr />
                    </div>
                    <ul className="list-unstyled">
                        <li><button className="text-light border-hover btn mt-3 border fw-bold"><img src="https://accounts.scdn.co/sso/images/new-google-icon.72fd940a229bc94cf9484a3320b3dccb.svg" />Sign up with Google</button> </li>
                        <li><button className="text-light border-hover btn mt-3 boder fw-bold"><img src="https://accounts.scdn.co/sso/images/new-facebook-icon.eae8e1b6256f7ccf01cf81913254e70b.svg" /> Sign up with Facebook</button> </li>
                        <li><button className="text-light border-hover btn mt-3 border fw-bold"><img src="https://accounts.scdn.co/sso/images/new-apple-icon.e356139ea90852da2e60f1ff738f3cbb.svg" />Sign up with Apple</button></li>
                    </ul>
                    <hr className="bdr-btm-2"></hr>
                    <p className="text-gry">Already have an account? <a href="#" className="underline">Log in here.</a> </p>
                    <footer><p className="  sign-footer text-gry">This site is protected by reCAPTCHA and the Google <a href="" className="text-gry underline">Privacy Policy</a> and <a href="" className="text-gry">Privacy Policy</a>and <a href="" className="text-gry underline">Terms of Service</a> apply.</p> </footer>



                </div>
                {/* </div> */}
            </main>






        </>
    )
}
export default Sign;