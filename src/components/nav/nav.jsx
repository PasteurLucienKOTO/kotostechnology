import React from 'react'
import "./nav.css"
import { Link } from "react-router-dom";


export default function Nav() {
  return (
    <nav className='box nav'>
      <ul className='href'>
          <Link to = "/"><a>Accueil</a></Link>
          <Link to = "/service"><a>Service</a></Link>
          <Link to = "/contact"><a>Contact</a></Link>
        </ul>
    </nav>
  )
}


/*<nav className='box nav'>
      <ul className='href'>
          <li><a href= "#accueil">Accueil</a></li>
          <li><a href= "#service">Service</a></li>
          <li><a href= "#contact">Contact</a></li>
        </ul>
    </nav>*/