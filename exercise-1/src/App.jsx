import React, { useState } from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  // const [isSunny , SetIsSunny ] = useState(false);
  // const [isRainy , SetIsRainy ] = useState(false);

  // defult weather is sunny
  const [weather , Setweather ] = useState(true); 
  function onSunClick() {
    // Complete this code when we click on Sunny Time
     if(weather === false){
      Setweather(true);
    }
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time 
    if(weather === true){
      Setweather(false);
    }
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    if(weather === true){
      return "Sunny Time";
    }else{
      return "Rain Time";
    }
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    if(weather === true){
      return "sunny";
    }else{
      return "rainy";
}
  }
  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick } >Sunny Time</button>
      <button onClick={onRainClick} >Rain Time</button>
    </main>
  );
}

export default App;
