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
            <Card title="Live Streams" img={livelogo} 
            description="Experience high-energy gameplay in real time.
                Join live sessions packed with action and interaction.
                Stay connected and never miss a moment of the thrill."/>
          </div>
          <div className='col-sm-4'>
            <Card title="Gaming Highlights" img={highlight} 
            description="Catch the best moments from our top gaming sessions.
            Fast, exciting clips showcasing skill and epic plays.
            Perfect for reliving the hype in just seconds."
            />
          </div>
          <div className='col-lg-4'>
            <Card title="Entertaining Content" img={entertaining}
            description="Fun, engaging videos crafted for pure enjoyment.
            From challenges to reactions — always fresh and exciting.
            Content that keeps you watching and wanting more."
            />
          </div>
        </div>
      </div>
      <br /><br />
      <h4><b><ins><i>You Can Join Us On</i></ins></b></h4><br /><br />
      <menu>
        <TabButton onSelect={()=>handleSelect('discord')}>Discord</TabButton>
        <TabButton onSelect={()=>handleSelect('socialMedia')}>Social Media</TabButton>
        <TabButton onSelect={()=>handleSelect('aboutChannel')}>About Channel</TabButton>
      </menu>
      <div className='container' id='contents'>{tabContent}</div><br />
      <br />
      <p className='copyright'>© 2025 PRIME GAMING. Level Up, But Don’t Copy. All Rights Reserved.</p>
    </>
  );
}

export default App;
