import React, { useState } from "react";
import Create from "./component/Create";
import "./App.css"
function App() {
  const [user, setUser] = useState({
    name: "",
    Email: "",
  });
  const sendData = (user) => {
    console.log("user")
    setUser(user);
  };
  return (
    <div>
      <Create sendData={sendData} />
      <div>
        <strong>{user.name}</strong>
        <br/>
        <strong>{user.Email}</strong>
      </div>
    </div>
  );
}
export default App;
