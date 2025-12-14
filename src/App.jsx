import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Nav from "./components/Nav";
import TriSection from "./components/TriSection";
import Footer from "./components/Footer";
import DaChat from "./components/DaChat";
import PulsatingModal from "./components/PulsatingModal";

function App() {
  const [count, setCount] = useState(0);

  let majorPicObj = {
    beauty: {
      one: "https://media.canva.com/v2/image-resize/format:PNG/height:200/quality:100/uri:ifs%3A%2F%2FM%2F9760096b-d9e7-4de4-a2f2-3f603abfe9c1/watermark:F/width:138?csig=AAAAAAAAAAAAAAAAAAAAAHCqJlFhB3vo2xPQZw5tjH5kwA8V2gtGIbGjcfG2yAGc&exp=1765441245&osig=AAAAAAAAAAAAAAAAAAAAANLGD_YgDH0tF6z2nNKzv7TNwYLqsvIr-k2ho-xOBm4R&signer=media-rpc&x-canva-quality=thumbnail",
      two: "https://media.canva.com/v2/image-resize/format:PNG/height:200/quality:100/uri:ifs%3A%2F%2FM%2Fc4cea127-600f-41c8-b2b5-495a8a5255e1/watermark:F/width:175?csig=AAAAAAAAAAAAAAAAAAAAAMruAO9D2UNuf2Znek2oGassqDCFAkMK90nTLUzOdVOS&exp=1765442473&osig=AAAAAAAAAAAAAAAAAAAAALnwz_Na1PqoOnrWoeH_nGvVPpZryWHxfNtaGG1hcLdR&signer=media-rpc&x-canva-quality=thumbnail",
      three:
        "https://media.canva.com/v2/image-resize/format:PNG/height:200/quality:100/uri:ifs%3A%2F%2FM%2F06989cd7-aa79-430c-8624-deb61a2088d1/watermark:F/width:160?csig=AAAAAAAAAAAAAAAAAAAAAOQmSKc0S6irkUh4lZB38a6TxWVvw3Zmjxi7LKDEm-5f&exp=1765440478&osig=AAAAAAAAAAAAAAAAAAAAAHVlPQUZbNup-OJA7s8y96j0f2rFzzfoEmRYfXK2GXES&signer=media-rpc&x-canva-quality=thumbnail",
    },
  };
  return (
    <>
      <div className="screenGod">
        <div className="hiddenLeft"></div>
        <div className="master_jmw">
          {/* Nav */}
          <Nav />
          <img
            src="https://i.pinimg.com/originals/08/97/fc/0897fc355e1d7b412d4d4910fa85df49.gif"
            alt=""
            className="montage"
          />

          <div className="sectionMain">
            {/* About */}
            <div className="about">
              <div className="abTitle">ABOUT</div>
              <p className="lorem">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Officiis cumque ratione quidem quisquam aliquid culpa maiores!
              </p>

              <p className="lorem1">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Temporibus quae possimus fuga.
              </p>
            </div>
            {/* AskMe */}
            <div className="askMe">
              <img
                src="https://media.canva.com/v2/image-resize/format:PNG/height:200/quality:100/uri:ifs%3A%2F%2FM%2F4b81585a-aecc-42c4-a8c9-b5a5cffe108c/watermark:F/width:200?csig=AAAAAAAAAAAAAAAAAAAAABBWMExjHcI2D083Y2N75IDcLbZfTDRvG8G9yYeg6LDv&exp=1765442325&osig=AAAAAAAAAAAAAAAAAAAAAH_DXGlVvCvlWG7c9h-h959KhgCIs5q5mUGQjpw1_bNJ&signer=media-rpc&x-canva-quality=thumbnail"
                alt=""
                className="askerLogo"
              />

              <p className="greyWords">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Eligendi recusandae et repellendus perspiciatis obcaecati
                magnam.
              </p>
              <PulsatingModal />
              
            </div>
          </div>

          {/* TriSection */}
          <TriSection topic={"Beauty"} picObj={majorPicObj.beauty} />
          <TriSection topic={"Relationships"} picObj={majorPicObj.beauty} />
          <TriSection topic={"Self Care"} picObj={majorPicObj.beauty} />
          <TriSection topic={"Entertainment"} picObj={majorPicObj.beauty} />


          <Footer />
        </div>
        <div className="hiddenRight"></div>
      </div>
    </>
  );
}

export default App;
