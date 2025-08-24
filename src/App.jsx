
import './App.css'
import Applayout from './layout/App';

import Main from './pages/Main';
import Login from './pages/auth/Login';
import Sign from './pages/auth/Sign ';
import Sign1 from './pages/auth/Sign1';
import Sign2 from './pages/auth/Sign2';
import Sign3 from './pages/auth/Sign3';
import ForgotPassword from './pages/auth/ForgotPassward';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Songs from './pages/song/Songs';
import Authlayout from './layout/Auth';
import { SingleAritst } from './pages/artist/Slug';
import {Toaster} from 'react-hot-toast';


function App() {


  return (
    <>

    <div><Toaster/></div>

      <BrowserRouter>
        <Routes>

          <Route element={<Applayout />} >
            <Route path='/' element={<Main />} />
            <Route path='/songs' element={<Songs />} />
            <Route path='/artist/:id' element={<SingleAritst />} />
          </Route>
          <Route element={<Authlayout/>} >

          <Route path='/login' element={<Login />} />
          <Route path='Sign' element={<Sign />} />
          <Route path='Sign1'element={<Sign1/>}/> 
          <Route path='Sign2'element={<Sign2/>}/>
          <Route path='Sign3'element={<Sign3/>}/>
          <Route path='ForgotPassword' element={<ForgotPassword />} />
          </Route>
        </Routes>

      </BrowserRouter>



    </>

  )                                                                                                                                                                                           
}

export default App;
