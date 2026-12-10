
import { useState } from "react";

const App = () => {

  const [val, setval] = useState("");
  const [text, setText] = useState("");

  function Call(e) {
    e.preventDefault();
  }

  function UpperCase() {
    setText(val.toUpperCase());
    setval("")
  }

  function LowerCase() {
    setText(val.toLowerCase());
      setval("")
  }

  return (
    <div className="center">
      <div className="box">

        <div className="reltive">
          <div className="absoulte">
            <h1 className="heading">Text Case Converter</h1>
          </div>
        </div>

        <form onSubmit={Call}>
          <input className="inp" type="text" value={val} onChange={(e) => setval(e.target.value)}/>

          <div className="flex">
            <button type="button" className="upper" onClick={UpperCase}>
              Upper Case
            </button>

            <button type="button" className="lower" onClick={LowerCase}>
              Lower Case
            </button>
          </div>
        </form>

        <div className="result">
          <h2>Result:</h2>  
          <div className="cen">
          <div className="answer">{text}</div>
            
            </div>        

        </div>

      </div>
    </div>
  );
};

export default App;
