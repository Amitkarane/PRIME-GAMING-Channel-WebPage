import livelogo from "./images/live stream.png";
import highlight from "./images/highlights.png";
import entertaining from "./images/entertaining.png";

export const CONCEPTS=[
  {
    img: livelogo,
    title: 'Live Stream',
    description: 'Experience high-energy gameplay in real time.Join live sessions packed with action and interaction.Stay connected and never miss a moment of the thrill.'
  },
  {
    img: highlight,
    title: 'Gaming Highlights',
    description: 'Catch the best moments from our top gaming sessions.Fast, exciting clips showcasing skill and epic plays.Perfect for reliving the hype in just seconds.'  
  },
  {
    img: entertaining,
    title: 'Entertaining Content',
    description: 'Fun, engaging videos crafted for pure enjoyment.From challenges to reactions — always fresh and exciting.Content that keeps you watching and wanting more.' 
  }
]

export const EXAMPLES = {
  discord: {
    title: 'Discord',
    description:
      'Join our PRIMEGAMING Discord community!\n Connect with gamers, share highlights, and join live discussions.\n Stay updated with events, tournaments, and exclusive content.',
        link:'Click here to join our Discord Server',
      code: `https://discord.gg/jBF5HX8VwV`,
  },
  socialMedia: {
    title: 'Social Media',
    description:
      'Stay connected with PRIMEGAMING on social media!Catch the latest updates, highlights, and gaming news.Follow us for exclusive content and community announcements.',
    code: `
<div>
  <h1>Welcome {userName}</h1>
  <p>Time to learn React!</p>
</div>`,
  },
  aboutChannel: {
    title: 'About Channel',
    description:
      'Welcome to PRIME GAMING — your ultimate destination for live streams, epic gaming highlights, and pure entertainment! Here, we bring the best moments from the gaming world straight to your screen, whether it’s clutch plays, fun community sessions, or action-packed gameplay. Our mission is to create a vibrant space where gamers connect, share, and enjoy the thrill of gaming together. Join us on this journey, become part of the PRIME community, and never miss out on the next big moment!',
    link:"YouTube Channel Link!!!",
    code: `https://youtube.com/@primegaming5155?si=UFK-VJWvKTsto77b`,
  }
};