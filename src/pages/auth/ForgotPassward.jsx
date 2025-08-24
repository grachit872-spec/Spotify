import Logo from "../../component/Logo";
const ForgotPassword = () => {
    return(
        <>
        
          <div className="container text-center pt-5  text-light mx-width ">
            <Logo/>
            <h2 className="fw-bold ddd mt-4">Reset Your Password</h2>
           <div className="mx-width"> Enter the email address or username linked to your Spotify account and we'll send you an email.</div>
           <div className="outer mt-3">
              <h6>Email address or username</h6>
            <input type="text" placeholder="" />
             </div>
             <a href=""><p className="mt-4 hover-link underline mx-width">Need support?</p></a>
             <div><button className="in-btn mt-4">Send link</button></div>

             <footer className="w-100  py-5"><p className="fs text-gry text-center bg-">This site is protected by reCAPTCHA and the Google <a href="" className="text-gry underline hover-link">Privacy Policy</a> and <a href="" className="text-gry hover-link">Privacy Policy</a>and <a href="" className="text-gry underline hover-link">Terms of Service</a> apply.</p></footer>
          </div>
        
        
        </>
    )
}
export default ForgotPassword;
    