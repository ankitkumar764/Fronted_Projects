import React, { useState } from 'react'

function Check() {
    const[count,setCount]=useState(0);
    console.log("rerender");
  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>{setCount(count+1)}}></button>
    </>
  )
}

export default Check