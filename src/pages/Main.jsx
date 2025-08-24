/* eslint-disable react/no-unknown-property */


import img8 from "../assets/img-8.jpg";
import img9 from "../assets/img-9.jpg";
import img10 from "../assets/img-10.jpg";
import img11 from "../assets/img-11.jpg";
import img12 from "../assets/img-12.jpg";
import img13 from "../assets/img-13.jpg";
import img14 from "../assets/img-14.jpg";

import img16 from "../assets/img-16.jpg";
import img17 from "../assets/img-17.jpg";
import img18 from "../assets/img-18.jpg";
import img19 from "../assets/img-19.jpg";
import img20 from "../assets/img-20.jpg";
import img21 from "../assets/img-21.jpg";

import topest1 from "../assets/topest-1.jpg"
import topest2 from "../assets/topest-2.jpg"
import topest3 from "../assets/topest-3.jpg"
import topest4 from "../assets/topest-4.jpg"
import topest5 from "../assets/topest-5.jpg"
import topest6 from "../assets/topest-6.jpg"

import bestest1 from "../assets/bestest-1.jpg"
import bestest2 from "../assets/bestest-2.jpg"
import bestest3 from "../assets/bestest-3.jpg"
import bestest4 from "../assets/bestest-4.jpg"
import bestest5 from "../assets/bestest-5.jpg"
import bestest6 from "../assets/bestest-6.jpg"
import bestest7 from "../assets/bestest-7.jpg"
import { PopularArtists } from "../component/PopularArtists";




const Main = () => {
    return (
        <>

            <div className="card card-bg-gradient-2">
                <div className="card-body px-4">
                    <PopularArtists />
                    <div className="divided"> <div className="row row-cols-7">
                        <div className="d-flex justify-content-between">
                            <a class="ex5" href="default.asp"><h4 className="text-light fw-bolder">Popular albums and singles</h4> </a>
                            <a className="ex5" href="default.asp"><p className="bolder gry"> Show all</p> </a>
                        </div>
                        <div className="col">
                            <img src={img8} alt="" className="rounded-2" width={125} />
                            <a href="" className="ex5">  <p className="m-0 ">Glory</p></a>
                            <a href="" className="ex5 text-gry"><p className="gry small">Yo Yo Honey Singh</p></a>

                        </div>
                        <div className="col">
                            <img src={img9} alt="" className="rounded-2" width={125} />
                            <a href="" className="ex5"><p className="m-0 ">Aashiqui 2</p> </a>
                            <a href="" className="ex5 text-gry"> <p className=" m-0 gry small wrap">Mithoon</p> </a>
                            <a href="" className="ex5 text-gry"> <p className="m-0 gry small wrap">AnkitTiwari</p> </a>
                            <a href="" className="ex5 text-gry"> <p className="m-0 gry small wrap">Jeet Gannguli</p> </a>

                        </div>
                        <div className="col">
                            <img src={img10} alt="" className="rounded-2" width={125} />
                            <a href="" className="ex5"><p className="m-0 ">Yeh Jawaani Hai Deewani</p></a>
                            <a href="" className="ex5 text-gry"><p className="gry small">Pritam</p> </a>

                        </div>
                        <div className="col">
                            <img src={img11} alt="" className="rounded-2" width={125} />
                            <a href="" className="ex5"><p className="m-0 ">WHO(Remixes)</p></a>
                            <a href="" className="ex5 text-gry"><p className="gry small">Jimin</p></a>

                        </div>
                        <div className="col">
                            <img src={img12} alt="" className="rounded-2" width={125} />
                            <a href="" className="ex5 text-gry"><p className="m-0 ">Making Memories</p></a>
                            <a href="" className="ex5 text-gry"><p className="gry small">Karan Aujla,Ikky</p></a>

                        </div>
                        <div className="col">
                            <img src={img13} alt="" className="rounded-2" width={125} />
                            <a href="" className="ex5"><p className="m-0 ">Jo Tum Mere Ho</p></a>
                            <a href="" className="ex5 text-gry"><p className="gry small">Anuv Jain</p> </a>

                        </div>
                        <div className="col">
                            <img src={img14} alt="" className="rounded-2" width={125} />
                            <a href="" className="ex5"><p className="m-0 ">Mismatched: Season 3... </p></a>
                            <a href="" className="ex5 text-gry"><p className="gry small">Mismatched-Cast</p></a>


                        </div>
                    </div> </div>
                    <div className="divided">
                        <div className="row row-cols-7">
                            <div className="d-flex justify-content-between">
                                <a class="ex5" href="default.asp"><h4 className="text-light fw-bolder">Popular radio</h4> </a>
                                <a className="ex5" href="default.asp"> <p className="bolder gry"> Show all</p> </a>
                            </div>
                            <div className="col">
                                <img src={img16} alt="" className="rounded-2 mb-1" width={125} />
                                <a href="">
                                    <p className="gry small">With Sachin-Jigar, Amit Trivedi,</p> </a>
                            </div>
                            <div className="col">
                                <img src={img16} alt="" className="rounded-2 mb-1" width={125} />
                                <a href="">
                                    <p className="gry small text-wrap">With A.R. Rahman, Vishal-Shekhar, Atif Aslam and more</p> </a>
                            </div>
                            <div className="col">
                                <img src={img17} alt="" className="rounded-2 mb-1" width={125} />
                                <a href="">
                                    <p className="gry small text-wrap">With Karan Aujla, Shubh, Sidhu Moose Wala and more</p> </a>
                            </div>
                            <div className="col">
                                <img src={img18} alt="" className="rounded-2 mb-1" width={125} />
                                <a href="">
                                    <p className="gry small text-wrap">With Armaan Malik, Mohit Chauhan, Pritam and more</p> </a>
                            </div>
                            <div className="col">
                                <img src={img19} alt="" className="rounded-2 mb-1" width={125} />
                                <a href="">
                                    <p className="gry small text-wrap">With Anirudh Ravichander, Harris Jayaraj, Santhosh Narayanan and more</p> </a>
                            </div>
                            <div className="col">
                                <img src={img20} alt="" className="rounded-2 mb-1" width={125} />
                                <a href="">
                                    <p className="gry small text-wrap ">With Badshah, Diljit Dosanjh, Harrdy Sandhu and more</p> </a>
                            </div>




                            <div className="col">
                                <img src={img21} alt="" className="rounded-2 mb-1" width={125} />
                                <a href="">
                                    <p className="gry small text-wrap">With Asha Bhosle, Abhijeet, Vinod Rathod and more</p> </a>
                            </div>

                        </div>
                    </div>
                    <div className="divided">    <div className="row">
                        <div className="d-flex justify-content-between">
                            <a class="ex5" href="default.asp"><h4 className="text-light fw-bolder">Featured Charts</h4> </a>
                        </div>
                        <div className="col">
                            <img src={topest1} alt="" className="rounded-2 mb-1" width={130} />
                            <a href="">
                                <p className="gry small text-wrap">Your weekly update of the most played tracks right now - Global.</p> </a>
                        </div>
                        <div className="col">
                            <img src={topest2} alt="" className="rounded-2 mb-1" width={130} />
                            <a href="">
                                <p className="gry small text-wrap">Your weekly update of the most played tracks right now - India.</p> </a>
                        </div>
                        <div className="col">
                            <img src={topest3} alt="" className="rounded-2 mb-1" width={130} />
                            <a href="">
                                <p className="gry small text-wrap">Your daily update of the most played tracks right now - Global.</p> </a>
                        </div>
                        <div className="col">
                            <img src={topest4} alt="" className="rounded-2 mb-1" width={130} />
                            <a href="">
                                <p className="gry small text-wrap">Your daily update of the most played tracks right now - India.</p> </a>
                        </div>
                        <div className="col">
                            <img src={topest5} alt="" className="rounded-2 mb-1" width={130} />
                            <a href="">
                                <p className="gry small text-wrap">Your daily update of the most viral tracks right now - Global.</p> </a>
                        </div>
                        <div className="col">
                            <img src={topest6} alt="" className="rounded-2 mb-1" width={130} />
                            <a href="">
                                <p className="gry small text-wrap">Your daily update of the most viral tracks right now - India.</p> </a>
                        </div>
                        <div className="col">

                        </div>
                    </div></div>
                    <div className="divided"> <div className="row row-cols-7">
                        <div className="d-flex justify-content-between">
                            <a class="ex5" href="default.asp"><h4 className="text-light fw-bolder">India's Best</h4> </a>
                            <a className="ex5" href="default.asp"> <p className="bolder gry"> Show all</p> </a>
                        </div>
                        <div className="col">
                            <img src={bestest1} alt="" className="rounded-2" width={125} />
                            <a href="">
                                <p className="gry small text-wrap">Hottest tracks from your favourite I-Pop Icons. Cover- King</p> </a>
                        </div>
                        <div className="col">
                            <img src={bestest2} alt="" className="rounded-2" width={125} />
                            <a href="">
                                <p className="gry small text-wrap">Bollywood Central, jab baje toh seedha dil ke centre mein lage 🫶🏼 Cover - Stree 2</p> </a>
                        </div>
                        <div className="col">
                            <img src={bestest3} alt="" className="rounded-2" width={125} />
                            <a href="">
                                <p className="gry small text-wrap">Ultimate 101 Punjabi Hits with Karan Aujla</p> </a>
                        </div>
                        <div className="col">
                            <img src={bestest4} alt="" className="rounded-2" width={125} />
                            <a href="">
                                <p className="gry small text-wrap">Finest collection of Tamil Music from the past 10 years
                                    Cover : Amaran</p> </a>
                        </div>
                        <div className="col">
                            <img src={bestest5} alt="" className="rounded-2" width={125} />
                            <a href="">
                                <p className="gry small text-wrap">The finest set of Telugu music from the past 10 years. Cover : Hi Nanna
                                </p> </a>
                        </div>
                        <div className="col">
                            <img src={bestest6} alt="" className="rounded-2" width={125} />
                            <a href="">
                                <p className="gry small text-wrap">Finest collection of Tamil Music from the past 10 years Cover : Aavesham</p> </a>
                        </div>
                        <div className="col">
                            <img src={bestest7} alt="" className="rounded-2" width={125} />
                            <a href="">
                                <p className="gry small text-wrap">Finest collection of Tamil Music from the past 10 years Cover : Aavesham</p> </a>
                        </div>
                    </div> </div>










                </div>
            </div>

        </>
    )
}
export default Main;