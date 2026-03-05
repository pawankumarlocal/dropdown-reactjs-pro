function Child2(props) {
  const handleReply=()=>{ 
props.sendReply("Received")
    }
     console.log("message");
  return ( 
    <div>
      <p>Message from parent:{props.MessagefromParent}</p>
      <button onClick={handleReply}>Acknowledge</button>
    </div>
  )
}
export default Child2