import React from 'react'
import "./containerbody.css"
import Cbgauche from './cbgauche/cbgauche'
import Cbdroit from './cbdroit/cbdroit'



export default function Containerbody() {
  return (
    <div className = "containerbody">
      <Cbgauche/>
      <Cbdroit/>
      </div>
  )
}
