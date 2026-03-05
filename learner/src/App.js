import { useState } from "react";
import "./App.css";
import Child from "./Component/Child";
function App() {
  const [message, SetMessage] = useState();
  const receivedFromChild = (data) => {
    SetMessage(data);
  };
  return ( 
    <div>
      <h2>Parent Component</h2>
      <h3>message:{message}</h3>
      <p>DatafromChild:{receivedFromChild}</p>
      <Child sendData={receivedFromChild} />
    </div> 
  );
  console.log(message);
  
}
export default App;

// import './App.css';
// import Child from './Component/Child';
// function App() {
//   // // TASK:Pass Multiple Props
//   // // Goal: Send name and age.
//   // const userName="Pawan"
//   // const age=21
//   // return (
//   //   <div>
//   //     <h2>Parent Component</h2>
//   //     <Child name={userName} age={21}/>
//   //      {/* Here we are sending name={userName} age={21}as props. */}
//   //   </div>
//   // );
//   return(
//     <Child buttonText="ClickMe"/>
//   )
// }
// export default App;
