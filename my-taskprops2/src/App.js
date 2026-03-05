import FirstComponent from "./Components/FirstComponent";
import "./App.css";
import SecondComponent from "./Components/SecondComponent";
import { useState } from "react";
function App() {
  const [message, setMessage] = useState();
  const [message2, setMessage2] = useState();  
  return (
    <div>
      <FirstComponent sendToParent1={setMessage} message2={message2} />
      <SecondComponent sendToParent2={setMessage2} message={message} />
    </div>
  );
}
export default App;


// import { useState } from "react";
// import "./App.css";
// import FirstComponent from "./Components/FirstComponent";
// import SecondComponent from "./Components/SecondComponent";
// function App() {
//   const [message, setMessage] = useState();
//   const handleFirstClick = () => {
//     setMessage("Recevied");
//   };
//   const handleSecondClick = () => {
//     setMessage("Hi");
//   };
//   return (
//     <div>
//       <h2>Message:{message}</h2>
//       <FirstComponent sendData={handleFirstClick} />
//       <SecondComponent sendData2={handleSecondClick} />
//     </div>
//   );
// }
// export default App
