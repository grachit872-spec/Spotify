const Sidenavbar = () => {
    return (
    
        <div className="card">
            <div className="card-body ">
                <div className=" d-flex justify-content-between ">
                    <span className="gry ps-3 fw-bolder">
                        <svg data-encore-id="icon" ole="img" fill="#656565" width={25} aria-hidden="true" class="Svg-sc-ytk21e-0 bneLcE e-9541-icon me-2" viewBox="0 0 24 24"><path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z"></path></svg>
                        Your Library
                    </span>
                    <svg data-encore-id="icon" role="img" fill="#656565" width={20} aria-hidden="true" class="Svg-sc-ytk21e-0 dYnaPI e-9541-icon" viewBox="0 0 16 16"><path d="M15.25 8a.75.75 0 0 1-.75.75H8.75v5.75a.75.75 0 0 1-1.5 0V8.75H1.5a.75.75 0 0 1 0-1.5h5.75V1.5a.75.75 0 0 1 1.5 0v5.75h5.75a.75.75 0 0 1 .75.75z"></path></svg>
                </div>
                <div className="card-1 mt-4">
                    <div className="card-body">
                        <p className="fw-bold">Create your first playlist</p>
                        <p>It's easy,we'II help you</p>
                        <button className="border rounded-pill px-3 py-1 small fw-bolder  ">Create playlist</button>
                    </div>
                </div>
                <div className="card-1 mt-4">
                    <div className="card-body">
                        <p className="fw-bold">Let's find some podcasts to follow</p>
                        <p>We'II keep you updated on new episodes</p>
                        <button className="border rounded-pill px-3 py-1 small fw-bolder">Browse podcasts</button>
                    </div>
                </div>
                <ul className="d-flex small list-unstyled gap-3 mt-5">
                    <a href="#" className="small gry"> <li>Legal</li> </a>
                    <a href="#" className="small gry"> <li>Safety&Privacy Center</li> </a>
                    <a href="#" className="small gry"> <li>Privacy Policy</li> </a>
                </ul>
                <ul className="d-flex small list-unstyled gap-3">
                    <a href="#" className="small gry"> <li>Coookies</li> </a>
                    <a href="#" className="small gry"> <li>About Ads</li> </a>
                    <a href="#" className="small gry"> <li>Accessibility</li> </a>
                </ul>
                <a href="" className="text-decoration-none text-light small"> <span>Cookies</span></a>
                <div className="mt-4">
                    <button className="rounded-pill border bg-transparent text-light px-3 py-1 small fw-bolder"> <svg data-encore-id="icon" role="img" fill="#fff" width={20} aria-hidden="true" class="Svg-sc-ytk21e-0 dYnaPI e-9541-icon" viewBox="0 0 16 16"><path d="M8.152 16H8a8 8 0 1 1 .152 0zm-.41-14.202c-.226.273-.463.713-.677 1.323-.369 1.055-.626 2.496-.687 4.129h3.547c-.06-1.633-.318-3.074-.687-4.129-.213-.61-.45-1.05-.676-1.323-.194-.235-.326-.285-.385-.296h-.044c-.055.007-.19.052-.391.296zM4.877 7.25c.062-1.771.34-3.386.773-4.624.099-.284.208-.554.329-.806a6.507 6.507 0 0 0-4.436 5.43h3.334zm-3.334 1.5a6.507 6.507 0 0 0 4.436 5.43 7.974 7.974 0 0 1-.33-.806c-.433-1.238-.71-2.853-.772-4.624H1.543zm4.835 0c.061 1.633.318 3.074.687 4.129.214.61.451 1.05.677 1.323.202.244.336.29.391.297l.044-.001c.06-.01.19-.061.385-.296.226-.273.463-.713.676-1.323.37-1.055.626-2.496.687-4.129H6.378zm5.048 0c-.061 1.771-.339 3.386-.772 4.624-.082.235-.171.46-.268.674a6.506 6.506 0 0 0 4.071-5.298h-3.03zm3.031-1.5a6.507 6.507 0 0 0-4.071-5.298c.097.214.186.44.268.674.433 1.238.711 2.853.772 4.624h3.031z"></path></svg> English</button> </div>
            </div>
        </div>
    )
}
export default Sidenavbar;