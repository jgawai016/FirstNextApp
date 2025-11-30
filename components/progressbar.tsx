import React from "react";

export default function Progressbar({value}: {value: number})
  {
    return(
      <div className="w-full bg-gray-200 rounded h-3 overflow-hidden">
        <div
        className="bg-green-500 h-3 transition-all duration-300"
        style={{width:`${value}%`}}></div>
      </div>
    )
  }
