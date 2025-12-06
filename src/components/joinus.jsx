import React from 'react'
import "./joinus.css";

export default function joinus({onSelect,children}){
  return (
    <div className='btn-group'>
      <button onClick={onSelect}>{children}</button>
    </div>
  )
}
