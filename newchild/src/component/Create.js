import React from 'react'

const Create = (props) => {
  const user={
    name:"I am Pawan react Developer",
    Email:"Pawan@gmail.com"
  }
  const onClickEvent=()=>{
    props.sendData(user)
  }
  return (
    <div>
            <h1>I am pawan </h1>
<button onClick={onClickEvent}>sendUserDetails</button>
    </div>
  )
}

export default Create
