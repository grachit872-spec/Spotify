import Logo from "./logo/";


const Header = () => {



    return (
<>
    <div className="bg-head fixed-top">
    <div className="container-fluid ">
        <div className="row mt-2 align-items-center px-2 ">
            <div className="col ps-4">
            <Logo />     
            </div>
           <div className="col-6">
           <svg data-encore-id="icon" fill="#ffff" className=" home rounded-pill me-1 p-2" role="img" width={45}aria-hidden="true" class="Svg-sc-ytk21e-0 bneLcE e-9541-icon" viewBox="0 0 24 24"><path d="M13.5 1.515a3 3 0 0 0-3 0L3 5.845a2 2 0 0 0-1 1.732V21a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h4v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7.577a2 2 0 0 0-1-1.732l-7.5-4.33z"></path></svg>
           <svg data-encore-id="icon" role="img" width={25} fill="white" aria-hidden="true" class="Svg-sc-ytk21e-0 bHdpig e-9541-icon M9l40ptEBXPm03dU3X1k" data-testid="search-icon" viewBox="0 0 24 24"><path d="M10.533 1.27893C5.35215 1.27893 1.12598 5.41887 1.12598 10.5579C1.12598 15.697 5.35215 19.8369 10.533 19.8369C12.767 19.8369 14.8235 19.0671 16.4402 17.7794L20.7929 22.132C21.1834 22.5226 21.8166 22.5226 22.2071 22.132C22.5976 21.7415 22.5976 21.1083 22.2071 20.7178L17.8634 16.3741C19.1616 14.7849 19.94 12.7634 19.94 10.5579C19.94 5.41887 15.7138 1.27893 10.533 1.27893ZM3.12598 10.5579C3.12598 6.55226 6.42768 3.27893 10.533 3.27893C14.6383 3.27893 17.94 6.55226 17.94 10.5579C17.94 14.5636 14.6383 17.8369 10.533 17.8369C6.42768 17.8369 3.12598 14.5636 3.12598 10.5579Z"></path></svg>
            <input type="text" className="input py-2 rounded-pill border-0 fw-semibold " placeholder="What do you want to play?" />
           </div>
           <div className="col text-end">
           <svg data-encore-id="icon" className="fw-bold" role="img" fill="#b3b3b3" width={17} aria-hidden="true" class="Svg-sc-ytk21e-0 dYnaPI e-9541-icon" viewBox="0 0 16 16"><path d="M4.995 8.745a.75.75 0 0 1 1.06 0L7.25 9.939V4a.75.75 0 0 1 1.5 0v5.94l1.195-1.195a.75.75 0 1 1 1.06 1.06L8 12.811l-.528-.528a.945.945 0 0 1-.005-.005L4.995 9.805a.75.75 0 0 1 0-1.06z"></path><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"></path></svg>
           <span className="text-gry small fw-bold"> install app</span>
          <a href="/sign"><button className="text-gry ms-1 small fw-bold ms-3">Sign up</button></a>
        
          <a href="/login"><button className=" border-0 rounded-pill px-4 py-2  ms-1 bg-light fw-bolder ms-2 ">Log in</button></a>
           </div>
        </div>
    </div>
     
    
    </div>

        </>

    )
}
export default Header;