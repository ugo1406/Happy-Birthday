import React, { useState } from "react";
import Input from "./Input";
import Output from "./Output";

export default function MainCard({ userName, setName, userAge, setAge, image, setImage, message, setMessage }) {


  return (
    <div className="main-page">
    <div className="main-card">
      <h1>Let's get to know you!</h1>
      <p>Just a couple of details</p>

      <Input
        name={userName}
        setName={setName}
        age={userAge}
        setAge={setAge}
        message={message}
        setMessage={setMessage}
        image={image}
        setImage={setImage}
      />
      
    </div></div>  
  );
}