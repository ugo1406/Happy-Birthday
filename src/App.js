//Express is a framework that helps Node create APIs


import { BrowserRouter, Routes, Route } from "react-router-dom"
import "./index.css";
import { useState } from "react";
import MainCard from "./MainCard";
import PageContinue from "./PageContinue";
import Gallery from "./Gallery";

export default function App() {

    const [userName, setName] = useState("");
  const [userAge, setAge] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState([]);

  return (
    <div className="app">
      {/* <MainCard /> */}

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainCard userName={userName} setName={setName} userAge={userAge} setAge={setAge} image={image} setImage={setImage} message={message} setMessage={setMessage} />} />
          <Route path="/Happybirthday" element={<PageContinue userName={userName} userAge={userAge} message={message} setMessage={setMessage} image={image} setImage={setImage}/>} />

          <Route path="/card/:cardId" element={<PageContinue />}/>
          <Route path="/Gallery" element={<Gallery image={image} setImage={setImage} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}





