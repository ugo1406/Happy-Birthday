import { useEffect, useState } from "react";
import confetti from"canvas-confetti";
import Output from "./Output";
import { Link, useParams } from "react-router-dom";
import Gallery from "./Gallery";

export default function PageContinue({ userName, userAge, message, setMessage, image, setImage }) {

const { cardId } = useParams();

const [card, setCard] = useState(null);

const shareLink = `${window.location.origin}/card/${cardId}`;

async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareLink);

    alert("Link copied!");
  } catch (error) {
    console.error(error);
  }
}

useEffect(() => {
  // Top-left
  confetti({
    particleCount: 120,
    angle: 45,
    spread: 80,
    origin: { x: 0, y: 0 },
  });

  // Top-right
  confetti({
    particleCount: 120,
    angle: 135,
    spread: 80,
    origin: { x: 1, y: 0 },
  });

  // Bottom-left
  confetti({
    particleCount: 120,
    angle: 315,
    spread: 80,
    origin: { x: 0, y: 1 },
  });

  // Bottom-right
  confetti({
    particleCount: 120,
    angle: 225,
    spread: 80,
    origin: { x: 1, y: 1 },
  });

  // Center explosion
  confetti({
    particleCount: 200,
    spread: 360,
    origin: { x: 0.5, y: 0.5 },
  });
}, []);

useEffect(() => {
  async function getCard() {
    try {
      const response = await fetch(
        `https://todayisforyou.onrender.com/cards/${cardId}`
      );

      const data = await response.json();

      console.log(data);

      setCard(data);
    } catch (error) {
      console.error(error);
    }
  }

  if (cardId) {
    getCard();
  }
}, [cardId]);

if (cardId && !card) {
  return <h2>Loading...</h2>;
}

    return(
      <>
      <nav>
        <Link to="/"> <button type="button">
      Home
      </button></Link>
        <Link to="/Gallery"> <button type="button">
      Gallery
      </button></Link>
      </nav>

      <div className="page-continue">
         
         {cardId && (
  <button onClick={copyLink}>
    Copy Share Link
  </button>
)}
     
     <Output
  userName={cardId ? card?.name : userName}
  userAge={cardId ? card?.age : userAge}
  message={cardId ? card?.message : message}
/>
      

<div className="continue">
      <Gallery image={image} setImage={setImage} />
      </div>
        </div>
    </>)
        
} 