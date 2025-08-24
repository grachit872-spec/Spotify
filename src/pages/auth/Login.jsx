import { useState } from "react";
import Logo from "../../component/Logo";
import axios from "axios";
import toast from "react-hot-toast";
const Login = () => {


    const [email , setEmail] = useState("")
    const [password , setPassword] = useState ("")

    // const handleSubmit = async (event)=>{
    // event.preventDefault();

    // try {
    //     if(!email || !password){
    //        alert ("please enter your email or password")
    //         return false
    //     }
    //   const response = await axios.post("http://127.0.0.1/auth/login", {email , password} )
       
    //   toast.success
    //   localStorage.setItem ("accessToken")
    //   console.log (response.data)

    // } catch (error) {
    //         console.error ("login",error)
    //         toast.error ()
    // }


    // }

    const handleSubmit = async (event)=>{
     event.preventDefault() 
try {
    if(!email || !password){
        alert ("please enter your email or password")
    }

    const response = await axios.post("http://127.0.0.1:3000/auth/login" , {email , password} )
   

 localStorage.getItem("accessToken", response.data.token)
 console.log(response.data)
} catch (error) {
    console.error("Login error",error);
    toast.error(error?.response?.data?.message)
}
    }
     

    return (
        <>


        <form onSubmit={handleSubmit}>
            
            <div className="container pt-5  pb-4 text-center">
                <div className="card rac">
                    <div className="card-body text-light">
                        <Logo />
                        <h2>Log in to Spotify</h2>  
                        {/* <button className="border-0 px-5 py-2 rounded-pill"> <img src="https://accounts.scdn.co/sso/images/new-google-icon.72fd940a229bc94cf9484a3320b3dccb.svg"/> <input trype="text" placeholder="Continue with Google "/> </button> */}
                        <ul className="list-unstyled">
                            <li><button className="border-hover text-white btn mt-2  fw-bold"><img src="https://accounts.scdn.co/sso/images/new-google-icon.72fd940a229bc94cf9484a3320b3dccb.svg" />Continue with Google</button> </li>
                            <li><button className="border-hover text-white btn mt-2  fw-bold"><img src="https://accounts.scdn.co/sso/images/new-facebook-icon.eae8e1b6256f7ccf01cf81913254e70b.svg" />Continue with Facebook</button> </li>
                            <li><button className=" border-hover text-white btn mt-2  fw-bold"><img src="https://accounts.scdn.co/sso/images/new-apple-icon.e356139ea90852da2e60f1ff738f3cbb.svg" />Continue with Apple</button></li>
                            <li><button className="border-hover text-white btn mt-2  fw-bold">Continue with phone number</button></li>
                        </ul>
                        <hr className="bdr-btm"></hr>
                        
                            {/* <> */}
                             <div className="outer">
                                <h6>Email or username</h6>
                                <form onSubmit={handleSubmit}>
                                <input onKeyUp={(e)=>  setEmail (e.target.value)} type="text" placeholder="Email or username" />
                                <h6>Password</h6>
                                <input onKeyUp={(e)=> setPassword (e.target.value) } type="text"placeholder="Password" />
                              </form> 
                            </div>

                            {/* </> */}
                        







                        <div><button className="in-btn mt-4">Log in  </button></div>
                        
                        <a href="/ForgotPassword"><p className="mt-5 hover-link underline">Forgot your password?</p></a>
                        <p className="text-gry">Don't have an account? <a href="#" className="underline hover-link">Sign up for Spotify.</a> </p>

                    </div>
                </div>
            </div>
        </form>



            <footer className="mt-5 rac card py-4">
                <p className="fs text-gry text-center small">This site is protected by reCAPTCHA and the Google <a href="" className="text-gry underline">Privacy Policy</a> and <a href="" className="text-gry">Privacy Policy</a>and <a href="" className="text-gry underline">Terms of Service</a> apply.</p>
            </footer>


 



            {/* <div className="bg-log"> */}


            {/* </div> */}





        </>
    )
}
export default Login;