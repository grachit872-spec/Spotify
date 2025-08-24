import Header from "../component/Header";
import Footer from "../component/Footer";
import Sidenavbar from "../component/Sidenavbar";
import { Outlet } from "react-router-dom";




const Applayout = () => {


    return (

        <>  
            <div className="container-fluid">
                <Header />
            </div>
            <div className="container-fluid py-3">
                <div className="row">
                    <div className="col-lg-3 col-12 d-none d-lg-block  py-5 pe-0">
                        <Sidenavbar />
                    </div>
                    <div className="col py-5">
                        <Outlet />
                        <Footer />

                     
                    </div>
                </div>
            </div>
        </>

       

    )
}

export default Applayout;