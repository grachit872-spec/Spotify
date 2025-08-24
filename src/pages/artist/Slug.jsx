/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */

import { useEffect, useState } from "react";
import ArtistsData from "../../data/artists.json";
import { useLocation } from 'react-router-dom'
import { ArtistTopTitle } from "../../component/ArtistTopTitle";

export const SingleAritst = () => {
    const location = useLocation();
    const [artist, setArtist] = useState({})

    useEffect(() => {

        const artistid = location.pathname.split("/artist/")[1];
        const artists = ArtistsData.filter((e) => e.id == artistid)

        if (artists.length == 0) {
            window.location.href = "/"
        }

        console.log(artists)
        setArtist(artists[0])


    }, [])




    return (
        <>

            {artist && <div className="card border-0 card-bg-gradient">
                <div className="card-body">
                    <ArtistTopTitle artist={artist} />

                </div>

                <div className="card-body card-bg-gradient-1">

                    <ul className="list-unstyled d-flex align-items-center gap-4">
                        <li><button className="buttonplay rounded-pill"><i class="fa-solid fa-play" ></i></button></li>
                        <li><button className="border-hover follow-btn">Follow</button></li>
                        <li><i class="fs-1 text-light fa-solid fa-ellipsis"></i></li>
                    </ul>
                    <h3 className="text-light fw-bold">Popular</h3>

                    <table className="table table-dark " cellPadding={10}>
                        <tr>
                            <td>1 <img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e0252fe6875028c892308ffc2f7" width={55} /><a className=" ex5 bg-transparent" href="default.asp">Tum Sa Hi </a> </td>

                            <td className="lite">379,316,634</td>
                            <td>5:21</td>
                        </tr>
                        <tr>
                            <td>2 <img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02ab1e3b16de1c7ec009880e97" width={55} /><a className="ex5 bg-transparent" href="default.asp">O Maahi </a> </td>

                            <td className="lite">379,316,634</td>
                            <td>5:21</td>
                        </tr>

                        <tr>
                            <td>3 <img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02fe77bd21eb38ff74b5f21524" width={55} /><a className="ex5 bg-transparent" href="default.asp">Ya Tune Kya Kiya </a> </td>

                            <td className="lite">379,316,634</td>
                            <td>5:21</td>
                        </tr>
                        <tr>
                            <td>4 <img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02a1c00de3e08bfde2c646c7a3" width={55} /><a className="ex5 bg-transparent" href="default.asp">Tera Hone Laga Hoon </a> </td>

                            <td className="lite">290,845,530</td>
                            <td>4:59</td>
                        </tr>
                        <tr>
                            <td>5 <img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02707ea5b8023ac77d31756ed4" width={55} /><a className="ex5 bg-transparent" href="default.asp">Subhanallah </a> </td>
                            <td className="lite">21,6788,775</td>
                            <td>4:09</td>
                        </tr>
                    </table>

                    <a href=""> <button className=" lite   border-0 bg-transparent fw-bolder">See More</button></a>
                    <a className="ex5 bg-transparent" href="default.asp"><h3 className="text-light fw-bold">Discography</h3></a>
                    <ul className="list-unstyled d-flex gap-3">
                        <li><button className="bg-light rounded-pill border px-3 py-1">Popular releases</button></li>
                        <li><button className="bg-light rounded-pill border px-3 py-1">Albums</button></li>
                        <li><button className="bg-light rounded-pill border px-3 py-1">Singles and EPs</button></li>
                        <li><button className="bg-light rounded-pill border px-3 py-1">Compilations</button></li>

                    </ul>
                    <div className="row row-cols-5">
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02d22f041dcea79dd8a7eace39" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Naina-Nikhil lyer Version</p> </a>
                            <a href=""> <p className="gry">Latest Release.Single</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02707ea5b8023ac77d31756ed4" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Ye Jawaani Hai Deewani</p> </a>
                            <a href=""> <p className="gry">2013.Album</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e0252fe6875028c892308ffc2f7" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Jab We Met</p> </a>
                            <a href=""> <p className="gry">2007.Album</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02bca30634e6cad10b97c03d21" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold text-wrap">Ae Dil Hai Mushkil (Original Motion Picture Soundtrack) [Deluxe Edition]</p> </a>
                            <a href=""> <p className="gry">2007.Album</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02095191f6b96fd9eff585befc" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold text-wrap">Love Aaj Kal (Original Motion Picture Soundtrack)</p> </a>
                            <a href=""> <p className=" text-wrap gry">2020.Album</p> </a>
                        </div>
                    </div>
                    <a className="ex5 bg-transparent" href="default.asp"><h3 className="text-light fw-bold">Featuring Pritam</h3></a>
                    <div className="row row-cols-5">
                        <div className="col">
                            <img className="rounded-4" src="https://thisis-images.spotifycdn.com/37i9dQZF1DZ06evO0QBBOU-default.jpg" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">This Is Pritam</p> </a>
                            <a href=""> <p className="gry">This is Pritam. The essential tracks, all in one playlist.</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/1wRPtKGflJrBx9BmLsSwlU/en" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Pritam Radio</p> </a>
                            <a href=""> <p className="gry text-wrap"> With Vishal-Shekhar, Atif Aslam, Mohit Chauhan and more</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67706f000000023f7b39872b6bb36288c1a52c" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Hot Hits Hindi</p> </a>
                            <a href=""> <p className="gry text-wrap">Hottest Hindi music that India is listening to. Cover - Stree 2</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67706f00000002af4db43f9afffbcb374846d6" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Trending Valentine's Hits</p> </a>
                            <a href=""> <p className="gry text-wrap">India's Ultimate Love Playlist. Cover - Bhool Bhulaiyaa 3 </p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67706f0000000283694cf8ca8a9432d07b99ba" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Trending Now Telgue</p> </a>
                            <a href=""> <p className="gry text-wrap">Trending songs from Tollywood!
                                Cover: Sankranthiki Vasthunnam</p> </a>
                        </div>
                    </div>
                    <a className="ex5 bg-transparent" href="default.asp"><h3 className="text-light fw-bold">Fans also like</h3></a>
                    <div className="row row-cols-5">

                        <div className="col">
                            <img className="rounded-pill" src="https://i.scdn.co/image/ab676161000051745ba2d75eb08a2d672f9b69b7" width={200} height={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">Arijit Singh</p> </a>
                            <a href=""><p className="gry">Artist</p></a>

                        </div>
                        <div className="col">
                            <img className="rounded-pill" src="https://i.scdn.co/image/ab67616100005174b69f6182a27407318b632a5f" width={200} height={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">Sachin-Jigar</p> </a>
                            <a href=""><p className="gry ">Artist</p></a>

                        </div>
                        <div className="col">
                            <img className="rounded-pill" src="https://i.scdn.co/image/ab6761610000517406f04f40ecb8ca92cb714908" width={200} height={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">Amitabh Bhattacharya</p> </a>
                            <a href=""><p className="gry ">Artist</p></a>
                        </div>
                        <div className="col">
                            <img className="rounded-pill" src="https://i.scdn.co/image/ab6761610000517490b6c3d093f9b02aad628eaf" width={200} height={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">Vishal-Shehkhar</p> </a>
                            <a href=""><p className="gry ">Artist</p></a>
                        </div>
                        <div className="col">
                            <img className="rounded-pill" src="https://i.scdn.co/image/ab67616100005174c40600e02356cc86f0debe84" width={200} height={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">Atif-Aslam</p> </a>
                            <a href=""><p className="gry ">Artist</p></a>
                        </div>
                    </div>
                    <a className="ex5 bg-transparent" href="default.asp"><h3 className="text-light fw-bold">Appears On</h3></a>
                    <div className="row row-cols-5">

                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e025f3ede47954a93aa03efe5f9" width={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">ANIMAL</p> </a>
                            <a href=""><p className="gry ">2023.Album</p></a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02627b5b17cb48f6e6956b842e" width={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">The Arijit Singh Collection</p> </a>
                            <a href=""><p className="gry ">2023.Album</p></a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e020b9cb672be380559d195047e" width={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">The Arijit Singh Collection</p> </a>
                            <a href=""><p className="gry ">2024.EP</p></a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e0234b868c8d485812aa5566043" width={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">ANIMAL(TELGUE)</p> </a>
                            <a href=""><p className="gry ">2023.Compilation</p></a>
                        </div>
                        <div className="col">
                            <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02133ed89e20fc96e20378df9c" width={200} />
                            <a href="" className="ex5"><p className="m-0 fw-semibold">Best Old Songs</p> </a>
                            <a href=""><p className="gry ">2024.Albums</p></a>
                        </div>
                    </div>
                    <a className="ex5 bg-transparent" href="default.asp"><h3 className="text-light fw-bold">Artist Playlists</h3></a>
                    <div className="row row-cols-5">

                        <div className="col">
                            <img className="rounded-2" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ce11f22c147de138bfd9ca37" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Dest Love hits</p> </a>
                            <a href=""> <p className="gry text-wrap">Your ultimate love playlist for all the feels and romantic vibes. Cover - Stree 2 | Trending, Hot hits, Bollywood Mush, Valentine's Hits, Love Songs 2025, Love Hits, Ultimate Romance, New Songs, 2025 songs</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-2" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cbc7abfcbb43cb4b9a88e2daf" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Best New In Dance 2025</p> </a>
                            <a href=""> <p className="gry text-wrap">Diwali House Party - Cover - Sunidhi Chauhan, Sanya Malhotra</p> </a>
                        </div>
                        <div className="col">
                            <img className="rounded-2" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cb1100cd3fc4769a5157e39a2" width={200} />
                            <a href="" className="ex5"> <p className="m-0 fw-bold ">Valentine's Love Hits</p> </a>
                            <a href=""> <p className="gry text-wrap">Discover the newest and most popular love songs for your daily listening.❤️ Cover - Darshan Raval, Dharal Surelia</p> </a>
                        </div>
                    </div>

                    <h3 className="text-light fw-bold">About</h3>
                    <div className="card-1 w-75 mx-3">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <img className="rounded-pill m-4" src="https://i.scdn.co/image/ab67616100005174cb6926f44f620555ba444fca" width={210} height={210} />
                                    <h5 className="text-light">41,934,063 monthly listeners</h5>
                                </div>

                                <button className="buttonplay-blue rounded-pill ">#79 in the world</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>}
        </>
    )
}
