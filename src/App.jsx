import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { sum, subtract, multiply, divide } from "./features/calculator/calcSlice";

export default function App() {

  const [firstNum, setFirstNum] = useState("");
  const [secondNum, setSecondNum] = useState("");

  const dispatch = useDispatch();
  const res = useSelector(state => state.myCalc.result);

  return (
    <div style={{margin:"100px"}}>
      <input placeholder="Insert first number" 
        value={firstNum} 
        onChange={(e) => setFirstNum(e.target.value)}>
      </input>
      <br></br>
      <input placeholder="Insert second number"
        value={secondNum}
        onChange={(e)=> setSecondNum(e.target.value)}>
      </input>
      <br></br>
      <br></br>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px"}}>
        <button onClick={()=> dispatch(sum({n1: firstNum, n2: secondNum}))}>Sum</button>
        <button onClick = {()=> dispatch(subtract({firstNum, secondNum}))}>Subtract</button>
        <button onClick = {()=> dispatch(multiply({firstNum, secondNum}))}>Multiply</button>
        <button onClick = {()=> dispatch(divide({n1: firstNum, n2:secondNum}))}>Divide</button>
      </div>
      <br></br>
      <p>Result: {res}</p>
    </div>
  )
}
