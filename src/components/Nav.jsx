import React from "react";

function Nav() {
  return (
    <>
      <div className="navTop">
        <div className="hiddenMotion"></div>
        <img
          src="https://media.canva.com/v2/image-resize/format:PNG/height:200/quality:100/uri:ifs%3A%2F%2FM%2F30152d03-f868-4e0d-9b45-59ebf1d9adf7/watermark:F/width:200?csig=AAAAAAAAAAAAAAAAAAAAAL7gIbGJT4Kf0NGIhbXpEGNPj78TAxKIJ34weInF4NAp&exp=1765439547&osig=AAAAAAAAAAAAAAAAAAAAAB1AHPtKfF7ZShtmOTqOGRsTByHUONihgeoPH2fEaTUS&signer=media-rpc&x-canva-quality=thumbnail"
          alt=""
          className="navImg"
        />
        <div className="socialMajor">
          <img src="https://i.pinimg.com/originals/16/e5/d9/16e5d969448f5418c4cd30c80c04b422.jpg" alt="" className="socialBtn" />
          <img src="https://www.lemon8-app.com/seo/image?item_id=7319899106066530822&index=1&sign=2948767c97974d5564c416760c8018fe" alt="" className="socialBtn" />
          <img src="https://www.pngkey.com/png/detail/800-8000853_email-rosa-png-png-email-logo-pink.png" alt="" className="socialBtn" />
        </div>
      </div>

      <div className="navLinks">
        <div className="navigator">About</div>
        <div className="navigator">Beauty</div>
        <div className="navigator">Relationships</div>
        <div className="navigator">Self Care</div>
        <div className="navigator">Entertainment</div>
      </div>
      
    </>
  );
}

export default Nav;
