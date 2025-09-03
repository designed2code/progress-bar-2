import { useState } from "react";
import "./App.css";
import { ProgressBar } from "./ProgressBar";

function App() {
  const [bars, setBars] = useState(0);
  const [numfilledUpBars, setNumFilledUpBars] = useState(0);
  return (
    <>
      <div className="wrapper">
        <div>
          <button onClick={() => setBars(bars + 1)}>Add</button>
        </div>
        <div className="bars">
          {new Array(bars).fill(0).map((_, index) => (
            <ProgressBar
              key={index}
              isEmpty={index > numfilledUpBars}
              onCompleted={() => {
                setNumFilledUpBars(numfilledUpBars + 1);
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
