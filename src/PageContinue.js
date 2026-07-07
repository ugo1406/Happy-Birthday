import { useEffect } from "react";
import confetti from"canvas-confetti";
import Output from "./Output";
import { Link } from "react-router-dom";
import Gallery from "./Gallery";

export default function PageContinue({ userName, userAge, image, setImage }) {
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
         
      <Output userName={userName} userAge={userAge} />
        </div>
    </>)
        
} 