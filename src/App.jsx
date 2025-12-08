import logo from './logo.svg';
import './App.css';
import Header from './components/Header.jsx';
import Card from './components/card.jsx';
import livelogo from "./images/live stream.png";
import highlight from "./images/highlights.png";
import entertaining from "./images/entertaining.png";
import { useState } from 'react';
import TabButton from "./components/joinus.jsx";
import { EXAMPLES } from "./data.js";
import { CONCEPTS } from './data.js'

function App() {
  const [selectedTopic, setSelectedTopic] = useState(null);

  function handleSelect(selectedbutton){
    setSelectedTopic(selectedbutton);
  }

  let tabContent = <p>SELECT THE SECTION FROM ABOVE BUTTON</p>;

  if(selectedTopic){
    tabContent = (
      <div>
        <h4><b><i>{EXAMPLES[selectedTopic].title}</i></b></h4>
        <h6>{EXAMPLES[selectedTopic].description}</h6>
        <a href={EXAMPLES[selectedTopic].code} target='_blank'>{EXAMPLES[selectedTopic].link}</a>
      </div>
    );
  }

  return (
    <>
      <Header/>
      <br /><br />
      <div className='container' id="cards">
        <div className='row'>
          <div className='col-sm-4'>
            <Card {...CONCEPTS[0]}/>
          </div>
          <div className='col-sm-4'>
            <Card {...CONCEPTS[1]}/>
          </div>
          <div className='col-sm-4'>
            <Card {...CONCEPTS[2]}/>
          </div>
        </div>
      </div>
      <br /><br />
      <h4><b><ins><i>You Can Join Us On</i></ins></b></h4><br /><br />
      <menu>
        <TabButton onSelect={()=>handleSelect('discord')}>Discord</TabButton>
        <TabButton onSelect={()=>handleSelect('socialMedia')}>Social</TabButton>
        <TabButton onSelect={()=>handleSelect('aboutChannel')}>About</TabButton>
      </menu>
      <div className='container' id='contents'>{tabContent}</div><br />
      <br />
      <p className='copyright'>© 2025 PRIME GAMING. Level Up, But Don’t Copy. All Rights Reserved.</p>
    </>
  );
}

export default App;
