import React from 'react'
import "./card.css"
export default function card({img,title,description}) {
  return (
    <>
        <img src={img} alt={title} />
        <h4><b><i>{title}</i></b></h4>
        <p><i>{description}</i></p>
    </>
  )
}
