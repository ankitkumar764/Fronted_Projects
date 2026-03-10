import React, { useState } from 'react'

function Counter() {
    const[count,setCount]=useState(0);
    function incr(){
        setCount(count+1);
    }
    function dec(){
        if(count>0){
            setCount(count-1);
        }
    }
    function res(){
        setCount(count=0);
    }
  return (
    <>
    <p>{count}</p>
    <button onClick={incr}>+</button>
    <button onClick={dec}>-</button>
    <button onClick={res}>Reset</button>
    </>
  )
}

export default Counter