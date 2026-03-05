import FirstComponent from "./FirstComponent";
function SecondComponent({sendToParent2,message}) {
  return (
    <div>
      <h2>SecondComponent</h2>
            <p>Message from component1:{message}</p>
      <button onClick={()=>sendToParent2("Received")}>RECEIVED</button>
             {/* send to component1  */}

    </div>
  );  
}
export default SecondComponent;








// import React from "react";

// function SecondComponent({ sendData2 }) {
//   return (
//     <div>
//       <h2>SecondComponent</h2>
//       <button onClick={sendData2}>Received</button>
//     </div>
//   );
// }

// export default SecondComponent;
