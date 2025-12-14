import React from 'react'

function Article({object}) {
  return (
    <div className='artGod'>
      <h1 className="artTitle">{object.topic}</h1>

      <div className="artFlex">

        <img src={object.imageOne} alt="" className="artPic" />
        <p className="artDesc">{object.content}</p>
      </div>

      <div className="artFlex">

        <p className="artDesc">{object.content}</p>
        <img src={object.imageTwo} alt="" className="artPic" />
      </div>
    </div>
  )
}

export default Article
