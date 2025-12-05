import React from 'react';
import logo from "./prime logo.png";
import "./Header.css";

export default function Header(props) {
  return (
    <div className='container'>
        <img className="imglogo" src={logo} alt="prime logo"/>
      <h3><b><i>PRIME GAMING</i></b></h3>
    </div>
  )
}
