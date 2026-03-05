import React from "react";
import { useState } from "react";


function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a , setA] = useState("")
  const [b , setB] = useState("")
  const [sum , setSum] = useState("")

  function onA(e){

    if(isNaN(Number(e.target.value))){
      console.log("A must be a  number")
      return
    }
    setA(Number(e.target.value))
    


  }

  function onB(e){
    if(isNaN(Number(e.target.value))){
      console.log("B must be a  number")
      return
    }
    setB(Number(e.target.value))
  }

  function sum2number(){

    if(typeof a == "string" || typeof b == 'string'){
      setSum("A and B must be a number")
      return
    }
    
    let sum2num = Number(a) +Number(b)
    setSum(sum2num)
  }

  /* You will need some function to handle the key pressed and button events */

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA}  />

      <label>B =</label>
      <input onKeyUp={onB}/>

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input 
        disabled 
        value={sum} 
        style={{ color: typeof sum === "string" ? "red" : "white" }}
      />
      <button onClick={sum2number}>Compute</button>
    </main>
  );
}

export default App;
