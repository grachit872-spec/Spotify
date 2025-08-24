/* eslint-disable react/no-unknown-property */

import { Link } from "react-router-dom"

import ArtistsData from "../data/artists.json";

export const PopularArtists = () => {



    return (
        <>
            <div className="d-flex justify-content-between ">
                <a class="ex5" href="default.asp"><h4 className="text-light fw-bolder">Popular artists</h4> </a>
                <a className="ex5" href="default.asp"> <p className="bolder gry"> Show all</p> </a>
            </div>

            <div className=" row">
                {ArtistsData && ArtistsData.map((item, index) => {
                    return (
                        <>
                            <div className="col-lg-2 col-4 card-hover-box pt-2" key={index}>
                                <Link to={"/artist/" + item.id}>
                                    <img src={"./src/assets/" + item.image} alt="" className="rounded-pill mb-2 card-thumb-image" />

                                    <h6 className="mb-0 text-white">{item.name}</h6>
                                    <p className="mt-0 small text-gry">Artist</p>

                                    <div className="play-btn">
                                        <img src="./src/assets/play-btn.png" className="img-fluid w-25 " />
                                    </div>
                                </Link>
                            </div>
                        </>
                    )

                })}



            </div>

        </>
    )
}