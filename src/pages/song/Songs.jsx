import img1 from "../../assets/img-1.jpg"
import img5 from "../../assets/img-5.jpg"
import img6 from "../../assets/img-6.jpg"

const Songs = () => {

    return (
        <div className="mt-2 pt-2 ">
            <div className="container  ">
                <div className="card mt-5 ">
                    <div className="card-body p-0 ">
                        <div className="bg-clr px-2">
                            <div className="d-flex align-items-center">
                                <img src="https://i.scdn.co/image/ab676161000051745ba2d75eb08a2d672f9b69b7" className="rounded-pill" width={260} height={260} />


                                <div className="ms-4">
                                    <img src="https://png.pngtree.com/png-clipart/20230422/original/pngtree-instagram-bule-tick-insta-blue-star-vector-png-image_9074860.png" width={30} />
                                    <span className="text-light fw-bold ms-2">Verified Artist</span>
                                    <h1 className="text-light incress-text">Arijit Singh</h1>
                                    <p className="fw-semibold">43,591,255 monthly listeners </p>

                                </div>

                            </div>
                        </div>
                        <div className=" bg-arjitt px-2">
                            <ul className="list-unstyled d-flex align-items-center gap-4">
                                <li><button className="buttonplay rounded-pill"><i class="fa-solid fa-play" ></i></button></li>
                                <li><button className=" border-hover follow-btn">Follow</button></li>
                                <li><i class=" text-light fa-solid fa-ellipsis"></i></li>
                            </ul>
                            <h3 className="text-light fw-bold">Popular</h3>
                            <table className="table table-dark" cellPadding={10}>
                                <tr>
                                    <td> 1<img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02d5f4378b1ffc9119fdc7306d" width={55} /> <a className="ex5 bg-transparent" href="default.asp">Sajni(From"Laapataa Ladies")</a> </td>
                                    <td className="lite">263,680,889</td>
                                    <td>2:50</td>
                                </tr>
                                <tr>
                                    <td> 2<img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02b85b4e8fb6ba961aedfde386" width={55} /><a className="ex5 bg-transparent" href="default.asp" >Apna Bana Le</a> </td>
                                    <td className="lite">377,519,178,</td>
                                    <td>4:21</td>
                                </tr>
                                <tr>
                                    <td> 3<img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02ba03ff79dad25f7c3542382f" width={55} /><a className="ex5 bg-transparent" href="default.asp">Tujhe Kitna Chanhe Lage(From"Kabir Singh")</a> </td>
                                    <td className="lite">477,351,741</td>
                                    <td>4:44</td>
                                </tr>
                                <tr>
                                    <td> 4<img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e02021d7017f73387b008eab271" width={55} /> <a className="ex5 bg-transparent" href="default.asp">Satranga(From"ANIMAL")</a></td>
                                    <td className="lite">335,830721</td>
                                    <td>4:31</td>
                                </tr>
                                <tr>
                                    <td> 5<img className="bg-transparent rounded-4" src="https://i.scdn.co/image/ab67616d00001e021aa5adad8593923dcdf1a7d0" width={55} /><a className="ex5 bg-transparent" href="default.asp">Humdard(From'Ek Villain")</a> </td>
                                    <td className="lite">311,019,236</td>
                                    <td>4:20</td>
                                </tr>
                            </table>
                            <a href=""> <button className=" lite   border-0 bg-transparent fw-bolder">See More</button></a>
                            <h3 className="text-light fw-bold mt-1">Artist Pick</h3>
                            <div className="d-flex  mt-1">
                                <img className="rounded-2" src="https://i.scdn.co/image/ab67616d00001e028405a129d4151b31d13721e0" width={70} />
                                <img className="rounded-pill" src="https://i.scdn.co/image/ab6761610000f1785ba2d75eb08a2d672f9b69b7" width={35} height={35} />
                                <div>
                                    <p className="gry fw-semibold m-0 mt-1">Posted By Arijit Singh</p>
                                    <a href="" className="ex5 fw-bold">Tu Hain Toh Main Hoon(From"Sky Force)</a>
                                    <p className="gry m-0">Single</p>
                                </div>
                            </div>
                            <div className="d-flex justify-content-between">
                                <a class="ex5" href="default.asp"><h3 className="text-light fw-bolder">Discography</h3> </a>
                                <a className="ex5" href="default.asp"> <p className="bold gry"> Show all</p> </a>
                            </div>
                            <ul className="list-unstyled d-flex gap-3">
                                <li><button className="bg-light rounded-pill border px-3 py-1">Popular releases</button></li>
                                <li><button className="bg-light rounded-pill border px-3 py-1">Albums</button></li>
                                <li><button className="bg-light rounded-pill border px-3 py-1">Singles and EPs</button></li>
                                <li><button className="bg-light rounded-pill border px-3 py-1">Compilations</button></li>

                            </ul>

                            <div className="row row-cols-5 px-2">
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02941a9670e8cc81cba9c82f2f" width={200} />
                                    <a href className="ex5 text-wrap fw-bold">Apna Bana Le X Tainu Khabar Nahi Smashup by DJ Raahul Pai & DJ Saquib</a>
                                    <a href=""><p className="gry">Latest Release.Single</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e021aa5adad8593923dcdf1a7d0" width={200} />
                                    <a href="" className="ex5 fw-bold">Ultimate Love Songs-Arijit Singh</a>
                                    <a href=""><p className="gry">2020.Album</p></a>

                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02627b5b17cb48f6e6956b842e" width={200} />
                                    <a href="" className="ex5 fw-bold">The Arijit Singh Collection</a>
                                    <a href=""><p className="gry">2023.Album</p></a>

                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02d5f4378b1ffc9119fdc7306d" width={200} />
                                    <a href="" className="ex5 fw-bold">Sajni(From"Laapataa Ladies")</a>
                                    <a href=""><p className="gry">2024.Single</p></a>

                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02ba03ff79dad25f7c3542382f" width={200} />
                                    <a href="" className="ex5 text-wrap fw-bold">Tujhe Kitna Chahne Lage (From "Kabir Singh")</a>
                                    <a href=""><p className="gry">2019.Single</p></a>

                                </div>
                            </div>
                            <div className="d-flex justify-content-between">
                                <a class="ex5" href="default.asp"><h3 className="text-light fw-bolder">Featuring Arijit Singh</h3> </a>
                                <a className="ex5" href="default.asp"> <p className="bold gry"> Show all</p> </a>
                            </div>
                            <div className="row row-cols-5 px-2">
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67706f0000000285c716247c24f66ef40f011e" width={200} />
                                    <a href="" className="ex5 fw-bold">This Is Arijit Singh</a>
                                    <a href=""><p className="gry">Bollywood crooner's essential songs.</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/4YRxDV8wJFPHPTeXepOstw/en-GB" width={200} />
                                    <a href="" className="ex5 fw-bold">Arijit Singh Radio</a>
                                    <a href=""><p className=" text-wrap gry">With Sachin-Jigar, Vishal-Shekhar, Amit Trivedi and more</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67706f000000023f7b39872b6bb36288c1a52c" width={200} />
                                    <a href="" className="ex5 fw-bold">Hot Hits Hindi</a>
                                    <a href=""><p className="text-wrap gry">Hottest Hindi music that India is listening to. Cover - Stree 2</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67706f00000002af4db43f9afffbcb374846d6" width={200} />
                                    <a href="" className="ex5 fw-bold">Trending Valentine's</a>
                                    <a href=""><p className="text-wrap gry">India's Ultimate Love Playlist. Cover - Bhool Bhulaiyaa 3</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67706f0000000283694cf8ca8a9432d07b99ba" width={200} />
                                    <a href="" className="ex5 fw-bold">Trending New Telgue</a>
                                    <a href=""><p className="text-wrap gry">Trending songs from Tollywood! Cover: Sankranthiki Vasthunnam</p></a>

                                </div>
                            </div>

                            <div className="d-flex justify-content-between">
                                <a class="ex5" href="default.asp"><h3 className="text-light fw-bolder">On Tour</h3> </a>
                                <a className="ex5" href="default.asp"> <p className="bold gry">View All upcoming concerts</p> </a>
                            </div>

                            {/* <ul>
                               <li>
                                <div className="d-flex">
                                    <p className="eee">Feb 16</p>
                                    <div>Chandigarh
                                        <p className="gry">Arijit Singh</p>
                                    </div>
                                </div>
                               </li>
                                <li></li>
                                <li></li>
                                </ul>   */}




                            <div className="row px-2">
                                <div className="col">
                                    <img src={img1} alt="" className="rounded-circle" width={180} height={180} />

                                    <a href="" className="ex5"><p className="m-0 fw-semibold">Pritam</p></a>
                                    <a href=""><p className="gry small ">Artist</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-pill" src="https://i.scdn.co/image/ab67616100005174bd6fbc7d0973cc33940781ad" width={180} />
                                    <a href="" className="ex5"><p className="m-0 fw-semibold">Sachin-Jigar</p></a>
                                    <a href=""><p className="gry small">Artist</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-pill" src="https://i.scdn.co/image/ab6761610000517406f04f40ecb8ca92cb714908" width={180} height={180} />
                                    <a href="" className="ex5"><p className="m-0 fw-semibold">Amitabh Bhattacharya</p> </a>
                                    <a href=""><p className="gry ">Artist</p></a>
                                </div>
                                <div className="col">
                                    <img src={img6} alt="" className="rounded-circle" width={180} height={180} />
                                    <a href="" className="ex5"><p className="m-0 fw-semibold">Atif Aslam</p></a>
                                    <a href=""><p className="gry small ">Artist</p></a>
                                </div>
                                <div className="col">
                                    <img src={img5} alt="" className="rounded-circle" width={180} height={180} />
                                    <a href="" className="ex5">  <p className="m-0 fw-semibold">Vishal-Shekhar</p></a>
                                    <a href=""><p className="gry small ">Artist</p></a>
                                </div>
                            </div>
                            <div className="d-flex justify-content-between">
                                <a class="ex5" href="default.asp"><h3 className="text-light fw-bolder">Discography</h3> </a>
                                <a className="ex5" href="default.asp"> <p className="bold gry"> Show all</p> </a>
                            </div>
                            <div className="row row-cols-5 px-2">
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02f000fdbe92e9a1058034fd33" width={200} />
                                    <a href className="ex5 text-wrap fw-bold">Sanam Teri Kasam (Original Motion Picture Soundtrack)</a>
                                    <a href=""><p className="gry">2016.Album</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e026404721c1943d5069f0805f3" width={200} />
                                    <a href className="ex5 fw-bold">Aaashiqui2</a>
                                    <a href=""><p className="gry">2013.Album</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02707ea5b8023ac77d31756ed4" width={200} />
                                    <a href className="ex5 fw-bold">Yeh Jawaani Hai Deewani</a>
                                    <a href=""><p className="gry">2013.Album</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e025f3ede47954a93aa03efe5f9" width={200} />
                                    <a href="" className="ex5"><p className="m-0 fw-semibold">ANIMAL</p> </a>
                                    <a href=""><p className="gry ">2023.Album</p></a>
                                </div>
                                <div className="col">
                                    <img className="rounded-4" src="https://i.scdn.co/image/ab67616d00001e02b0f9ceb59927ab76fe6269be" width={200} />
                                    <a href className="ex5 text-wrap fw-bold">Hamari Adhuri Kahani (Original Motion Picture Soundtrack)</a>
                                    <a href=""><p className="gry">2015.Album</p></a>
                                </div>
                            </div>
                            <div className="d-flex justify-content-between">
                                <a class="ex5" href="default.asp"><h3 className="text-light fw-bolder">Artist Playlists</h3> </a>
                                <a className="ex5" href="default.asp"> <p className="bold gry"> Show all</p> </a>
                            </div>
                        </div>

                        <div className="row row-cols-5 px-2">
                            <div className="col">
                                <img className="rounded-2" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000d72cb1100cd3fc4769a5157e39a2" width={200} />
                                <a href="" className="ex5"> <p className="m-0 fw-bold ">Valentine's Love Hits</p> </a>
                                <a href=""> <p className="gry text-wrap">Discover the newest and most popular love songs for your daily listening.❤️ Cover - Darshan Raval, Dharal Surelia</p> </a>
                            </div>
                            <div className="col">
                                <img className="rounded-2" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ce11f22c147de138bfd9ca37" width={200} />

                                <a href="" className="ex5"> <p className="m-0 fw-bold ">Dest Love hits</p> </a>
                                <a href=""> <p className="gry text-wrap">Your ultimate love playlist for all the feels and romantic vibes. Cover - Stree 2 | Trending, Hot hits, Bollywood Mush, Valentine's Hits, Love Songs 2025, Love Hits, Ultimate Romance, New Songs, 2025 songs</p> </a>
                            </div>
                            <div className="col">
                                <img className="rounded-4" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da844f8cfff9358d71addac1818a" width={200} />
                                <a href="" className="ex5 fw-bold">Oriyon Music By Arijit Singh</a>
                                <a href=""><p className="text-wrap gry">The healing tunes by Arijit Singh in one place..🌻🪷</p></a>

                            </div>
                            <div className="col">
                                <img className="rounded-4" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84263b9010cba707183607f29a" width={200} />
                                <a href="" className="ex5 fw-bold">Romance with Arijit Singh</a>
                                <a href=""><p className="text-wrap gry"> | Best of Arijit Singh | King of Romance | Trending Songs | Reels Viral Track</p></a>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between">
                            <a class="ex5" href="default.asp"><h3 className="text-light fw-bolder">Discovered on</h3> </a>
                            <a className="ex5" href="default.asp"> <p className="bold gry"> Show all</p> </a>
                        </div>
                        <div className="row row-cols-5 px-2">
                            <div className="col">
                                <img className="rounded-4" src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8474d28e2d8f83ff5f0b653212" width={200} />
                                <a href="" className="ex5 fw-bold">Arijit Singh All Songs ❤️</a>
                                <a href=""><p className="text-wrap gry">Presenting ❤️‍🩹 to you guy's Arijit Singh All happy 😊 & sad 😢 songs!</p></a>
                            </div>
                            <div className="col">
                                <img className="rounded-4" src="https://i.scdn.co/image/ab67706f000000021acaf3fed5b4395aea790185" width={200} />
                                <a href="" className="ex5 fw-bold">Bollywood Mush</a>
                                <a href=""><p className="text-wrap gry">Let these songs be the background score to your love story. Cover - Kabir Singh</p></a>
                            </div>
                            <div className="col">
                                <img className="rounded-4" src="https://i.scdn.co/image/ab67706f0000000285c716247c24f66ef40f011e" width={200} />
                                <a href="" className="ex5 fw-bold">This Is Arijit Singh</a>
                                <a href=""><p className="gry">Bollywood crooner's essential songs.</p></a>
                            </div>
                            <div className="col">
                                <img className="rounded-4" src="https://i.scdn.co/image/ab67706f00000002af4db43f9afffbcb374846d6" width={200} />
                                <a href="" className="ex5 fw-bold">Trending Valentine's Hits </a>
                                <a href=""><p className="text-wrap gry">India's ultimate love playlist ❤️ Cover - Bhool Bhulaiyaa 3</p></a>
                            </div>
                            <div className="col">
                                <img className="rounded-4" src="https://i.scdn.co/image/ab67706f000000023f7b39872b6bb36288c1a52c" width={200} />
                                <a href="" className="ex5 fw-bold">Hot Hits Hindi</a>
                                <a href=""><p className="text-wrap gry">Hottest Hindi music that India is listening to. Cover - Stree 2</p></a>
                            </div>
                        </div>
                        <div className="card-1">
                    <div className="card-body">
                        <div className="d-flex  justify-content-between">
                            <div>

                         <img className="rounded-pill m-4" src="https://i.scdn.co/image/ab676161000051745ba2d75eb08a2d672f9b69b7" width={210} height={210}/>
                         <h5 className="text-light">41,934,063 monthly listeners</h5>

                            </div>
                            <button className="buttonplay-blue rounded-pill">#79 in the world</button>
                        </div>
                    </div>
                </div>
                    </div>
                </div>
              
            </div>
        </div>



    )
}

export default Songs