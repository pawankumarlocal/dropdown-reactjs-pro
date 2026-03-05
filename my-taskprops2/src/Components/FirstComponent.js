function FirstComponent({sendToParent1,message2}) {
  return (
    <div>
      <h2>FirstComponent</h2>
      <p>Message from component2:{message2}</p>
      <button onClick={() =>sendToParent1("Hi")}>SEND</button>
      {/* send to component2 */}
    </div>
  );
}
export default FirstComponent;










// import React, { useState } from "react";
// function FirstComponent({sendData}) {

//   return (
//     <div>
//       <h2>FirstComponent</h2>
//       <button onClick={sendData}>Send</button>
//     </div>
//   );
// }

// export default FirstComponent;
