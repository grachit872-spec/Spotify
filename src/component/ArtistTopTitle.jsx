/* eslint-disable react/prop-types */
export const ArtistTopTitle = ({ artist }) => {

    return (
        <>
            <div className="row align-items-center">
                <div className="col-3">
                    <img src={"/src/assets/" + artist?.image} alt="" className="rounded-pill mb-2  card-thumb-image-1" />

                </div>
                <div className="col">
                    <div className="text-light"> <img src="https://cdn-icons-png.flaticon.com/512/9195/9195920.png" width={30} />
                        <span className="small">Verified Artist</span>
                        <h5 className="display-1 fw-bold ">{artist?.name}</h5>

                        <p className="small">41,975,976 monthly listeners</p>

                    </div>


                </div>

            </div>
        

        </>
    )
}