import React, { useState } from 'react'
import Child1 from "./Child1";
function Parent() {
  const[sentText,setSentText]=useState("")
   const [messageToChild2,setMessageToChild2]=useState("")
   const handleclick = () => {
     setSentText("Hi")
    };
    console.log(messageToChild2);
  return (
    <div>
      <p>Message form Child2:{messageToChild2}</p> 
      <button onClick={handleclick}> ClickMe </button>
            <Child1 messageforChild2={sentText}
           sendBackReplytoParent={setMessageToChild2}/>
    </div>
  );
}
export default Parent
