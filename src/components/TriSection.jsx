import React from "react";
import ModalWithFavorite from "./Modal";
function TriSection({ topic,picObj}) {
  return (
      <div className="triGod">
        <div className="mainSliderTitle">{topic}</div>
      <div className="triHolder">
    <div className="sectionA">
        <img src={picObj.one} alt="" className="picHere" />
        <h3 className="titler"> How To Get Over Your Ex</h3>
        <p className="descripMe">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
        
      </div>
      <div className="sectionB">
        <img src={picObj.two} alt="" className="picHere" />
        <h3 className="titler"> How To Get Over Your Ex</h3>
        <p className="descripMe">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
       
      </div>
      <div className="sectionC">
        <img src={picObj.three} alt="" className="picHere" />
        <h3 className="titler"> How To Get Over Your Ex</h3>
        <p className="descripMe">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
       
      </div>
      {/* <button className="btnClique">Read More</button> */}
      <ModalWithFavorite/>
      </div>
        
    </div>
  );
}

export default TriSection;
