import React from 'react'
import "./nav.css"
import { Link } from "react-router-dom";


export default function Nav() {
  return (
    <nav className='box nav'>
      <ul className='href'>
          <Link to = "/">Accueil</Link>
          <Link to = "/service">Service</Link>
          <Link to = "/contact">Contact</Link>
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