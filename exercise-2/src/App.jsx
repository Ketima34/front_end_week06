import React , {useState} from "react";
function App() {
  /* You will need to use a boolean state to keep the value of the text entered */
  const [text , SetText ] = useState("");


  /* You will need a function to handle a key pressed on the first input and update the state*/
  function onKeyPressed(event) {
    SetText(event.target.value);
  }
  return (
    <main>
      <h1>Upper Case Converter</h1>

      <label>Enter any text !</label>
      <input onChange={onKeyPressed} />

      <p>
        <label>Here is the text in upper case</label>

        <input value={text.toUpperCase()} />
      </p>
    </main>
  );
}

export default App;
