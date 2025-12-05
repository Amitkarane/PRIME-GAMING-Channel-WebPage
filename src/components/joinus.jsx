import React from 'react'
import "./joinus.css";

export default function joinus({onSelect,children}){
  return (
    <>
      <button onClick={onSelect}>{children}</button>
    </>
  )
}
