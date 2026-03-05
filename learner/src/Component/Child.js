import React from 'react'
function Child({sendData}) {
  const handleClick=()=>{
sendData("Hi")
  }
  const handleBye=()=>{
sendData("Helo")
  }
  return (
    <div>
      <h2>Child Component</h2>
      <button onClick={handleClick}>Send</button>
            <button onClick={handleBye}>BYe</button>

    </div>
  )
}

export default Child


// import React from<h2></h2> 'react'
// function Child(buttonText) {
//   return (
//     <div>
//    <h3>Child Component</h3> 
//    {/* <p>Name:{props.name}</p>
//       <p>Age:{props.age}</p>
//  The child receives the prop using props.name and props.age */}
//  <button>buttonText</button>
//     </div>
//   )
// }
// export default Child
