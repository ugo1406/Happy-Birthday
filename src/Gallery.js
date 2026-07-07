import { Link } from "react-router-dom";

export default function Gallery({ image, setImage }) {
    return(<>
         <nav>
        <Link to="/"> <button type="button">
        Home
      </button></Link>
        
      </nav> 
        <div className="container">
  {image.map((img, index) => (
        <img
          key={index}
          src={URL.createObjectURL(img)} //this will create a temporary URL for the image file
          alt={img.name}
        />
      ))}
      </div>
   </> )
}