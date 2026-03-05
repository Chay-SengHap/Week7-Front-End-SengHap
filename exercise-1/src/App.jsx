import React, { useState } from "react";
import './index.css'

function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isRaining , setIsRaining] = useState(false)
  


  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setIsRaining(false)
    getTitle()
    

  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setIsRaining(true)
    getTitle()

  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    const title = isRaining ? "Raining" : "Sunny"
    return title
  }

  function getBackgroundColor() {
    const bgColor = isRaining ? "rainy" : "sunny";
    return bgColor;
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
