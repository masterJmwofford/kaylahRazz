import React from 'react'

function DaChat() {
  return (
    <>
    <div className="chatContainer">


      <div className="chatbar">
      TOPIC: Are Affirmations Truly Effective? 
      </div>

      <div className="screen"></div>
<div className="optionsScreen">
  <button className="btnClique">Switch Topic</button>
  <button className="btnClique">Live Q&A</button>
  <button className="btnClique">Affirmations</button>
</div>
    <div className="chatBox">

        <input type="text" className="chatTalk" />
        <button className='btnClique'>Ask</button>
    </div>
    </div>
    
    
    </>
  )
}

export default DaChat
