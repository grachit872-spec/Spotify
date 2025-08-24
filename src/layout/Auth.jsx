// import Header from "../component/Header";
// import Footer from "../component/Footer";
// import Sidenavbar from "../component/Sidenavbar";
import { Outlet } from "react-router-dom";




const Authlayout = () => {


    return (

        <div className="container-fluid">

            <div className="row">
               
                <div className="col-5 mx-auto ">
                    <div className="">
                        <Outlet />
                    </div>

                </div>
            </div>

        </div>


    )
}

export default Authlayout;