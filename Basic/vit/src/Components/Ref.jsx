// import { useState,useRef } from "react";

// function App(){

//  const [count,setCount] = useState(0);

//  const renderCount = useRef(-2);

//  renderCount.current++;

//  return(

//   <div>

//    <h2>Count: {count}</h2>

//    <h2>Render Count: {renderCount.current}</h2>

//    <button onClick={()=>setCount(count+1)}>
//     Increase
//    </button>

//   </div>

//  )

// }

// export default App;






// // 1111111111-------->>DOM_MANIPULATION_KE_LIYE
// //  React input element ko inputRef.current me store kar deta hai.
// import { useRef } from "react";

// function App(){

//  const inputRef = useRef();

//  function focusInput(){
//   inputRef.current.focus();
//  }

//  return(
//   <div>

//    <input ref={inputRef} type="text" />

//    <button onClick={focusInput}>
//     Focus Input
//    </button>

//   </div>
//  )
// }

// export default App;








// // 2222222222--------->>Value_Store_Karne_liye
// import { useState, useRef, useEffect } from "react";

// function Ref(){

//  const [count,setCount] = useState(0);
//  const prevCount = useRef();

//  useEffect(()=>{
//   prevCount.current = count;
//  },[count]);

//  return(
//   <div>
//    <h1>Current: {count}</h1>
//    <h2>Previous: {prevCount.current}</h2>

//    <button onClick={()=>setCount(count+1)}>
//     Increase
//    </button>
//   </div>
//  )
// }

// export default Ref;









// 333333333333--------->>>>>Timer_Id_Ko_Store_Karne_Ke_Liye
import { useRef } from "react";

function App(){

 const timerRef = useRef();

 function startTimer(){
  timerRef.current = setInterval(()=>{
   console.log("Running...");
  },1000);
 }

 function stopTimer(){
  clearInterval(timerRef.current);
 }

 return(
  <div>

   <button onClick={startTimer}>Start</button>
   <button onClick={stopTimer}>Stop</button>

  </div>
 )
}

export default App;