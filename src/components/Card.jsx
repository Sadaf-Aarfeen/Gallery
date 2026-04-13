import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url} target="_main">
          <div>
            <img
              className="h-50 w-54 object-cover rounded-2xl"
              src={props.elem.download_url}
            ></img>
            <h1 className="text-xl py-3">{props.elem.author}</h1>
          </div>
        </a>
    </div>
  )
}

export default Card