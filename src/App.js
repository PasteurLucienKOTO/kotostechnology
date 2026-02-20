/*import logo from './logo.jpg';*/
import React from 'react';
import "./App.css";
import Header from "./components/header/header";
import Nav from "./components/nav/nav";
import Containerbody from "./components/containerbody";
import Footer from "./components/footer/footer";
/*import Header from "./components/header/header";
import Nav from "./components/nav/nav";
import Containerbody from "./components/containerbody";*/
/*import Cbdroit from "./components/cbdroit/cbdroit";
import Cbgauche from "./components/cbgauche/cbgauche";
import Section from "./components/section/section";
import Article from "./components/article/article";
import Aside from "./components/aside/aside";*/
/*import Footer from "./components/footer/footer";*/
import { BrowserRouter, Route, Routes } from "react-router-dom";//npm i react-router-dom@^6.20.0 (à installer)
import Accueil from "./pages/accueil/accueil"
import Service from "./pages/service/service"
import Contact from "./pages/contact/contact"





function App()  {
  return (
    <div class = "div-content"> 
      <Header/>

      <BrowserRouter>
        <Nav/>
      <Routes>
        <Route path = "/" element = {<Accueil/>}/>
        <Route path = "/service" element = {<Service/>}/>
        <Route path = "/contact" element = {<Contact/>}/>
      </Routes>  
      </BrowserRouter> 

      <Containerbody/>
      <Footer/>
      
    </div>
    
  );

}

export default App;



/*<Header/>
<Nav/>
<Containerbody/>
<Footer/>*/

/*
/*function App() {
  return (
    <div className="App">
      
      <header className="App-header">
        <h1>BIENVENU DANS LE SITE KOTOS TECHNOLOGY</h1>
      </header>
      <nav className='nav'>
        <ul className='href'>
          <li><a href= "#accueil">Accueil</a></li>
          <li><a href= "#service">Service</a></li>
          <li><a href= "#contact">Contact</a></li>
        </ul>
      </nav>
      <section className='section'> 
        <h2>Nos Services</h2> 
        <p>Nous proposons des solutions <br></br>adaptées 
           pour le développement web, <br></br>
           la formation et le conseil.</p>
      <ul>
        <li>Création de sites web</li>
        <li>Applications mobiles</li>
        <li>Formations techniques</li>
      </ul>
      </section>
      
    </div>
  );
}

export default App; */
