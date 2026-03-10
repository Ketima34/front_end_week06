import React, { useState } from "react";
function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a , SetA ] = useState("");
  const [b , SetB ] = useState("");
  const [result , SetResult ] = useState("");
  const [error , SetError ] = useState(false);
  /* You will need some function to handle the key pressed and button events */
    function onA(event) {
    SetA(event.target.value);

    }
    function onB(event) {
      SetB(event.target.value);
    }

    function onCompute() {
      if(isNaN(a) || isNaN(b)){
        SetError(true);
        SetResult("Error: Please enter valid numbers");
      }else{
        SetError(false);
        SetResult(parseFloat(a) + parseFloat(b));
      }
    }
  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B = </label>

      <input value={result}  disabled style={{ color: error ? "red" : "black" }} /> 
 
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
