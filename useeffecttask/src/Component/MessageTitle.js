import React, { useEffect, useState } from "react";
function MessageTitle() {
  const [showMessage, setShowMessage] = useState(true);
  const handlerShow = () => {
    setShowMessage(!showMessage);
    console.log(showMessage);
  };
  useEffect 
    ((showMessage) => {
      const timer = setInterval(() => {
                setShowMessage(false); 
        console.log(showMessage);
      }, 10000);
      return () => {
        clearInterval(timer);
      };
    },
    [showMessage]);
    console.log(showMessage);
     
  return (
    <div
      className="container"
      style={{
        height: showMessage ? 250 : 40,
        transition: "height 0.5s ease",
      }}
    >
      <div>
        <div className="innerContainer">
          <div>MESSAGE</div>
          <div onClick={handlerShow}>
            {showMessage ? (
              <img
                src="https://cdn-icons-png.flaticon.com/128/1828/1828778.png"
                alt=""
                style={{ width: "12px", height: "10px" }}
              />
            ) : (
              <img
                src="https://www.iconpacks.net/icons/2/free-arrow-down-icon-3101-thumb.png"
                alt=""
                style={{ width: "12px", height: "10px" }}
              />
            )}
          </div>
        </div>
        <div
          className="paragraph"
          style={{
            display: showMessage ? "block" : "none",
            transition: "display 0.2s ease-out",
          }}
        >
          <p>B Pawan Kumar Front Developer,</p>
          <p>* Techincal Skill: HTML ,CSS and React Js.</p>
          <p>* My Hobby: Cricket,Football,lisening songs and cooking.</p>
        </div>
      </div>
    </div>
  );
}
export default MessageTitle;
