import React from 'react'
import "./Card.css"

const Card = (props) => {
  return (
      <div className="cards" style={{overflow:"hidden"}}>
        <h1>{props.title}</h1>
        <img src="https://i.pinimg.com/736x/78/ea/ee/78eaee14312343d0ab86de08fe076ccc.jpg" alt="" width={300} style={{border:"2px solid red"}}/>
        <p>{props.description}</p>
      </div>
  )
}

export default Card
