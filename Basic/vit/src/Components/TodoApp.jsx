import React, { useReducer, useState } from "react";

function TodoApp() {

  const initialState = [];

  function reducer(state, action) {

    if (action.type === "ADD_TODO") {
      return [...state,  action.payload];
    }

    if (action.type === "DELETE_TODO") {
      return state.filter((_, index) => index !== action.payload);
    }

    return state;
  }

  const [todos, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");

  // function addTodo() {
  //   dispatch({
  //     type: "ADD_TODO",
  //     payload: text
  //   });
  //   setText("");
  // }

  return (
    <div>

      <input
        placeholder="Enter todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={()=>{dispatch({type:"ADD_TODO",payload:text});setText("")}}>
        Add
        </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => dispatch({type: "DELETE_TODO",payload: index})}>
              ❌
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default TodoApp;



// // -------------------------------------->COMPLETE_EXPLAINATION
// 1.>PEHLE USEREDUCER SE TODO NAAM SE ARRAY WITH {DISPATCH,REDUCER=>BY_DEFAULY}
//     -->  USKE UPAR PHIR FUNCTION REDUSER{action.type===from DISPATCH OF BUTTON PAYLOAD}
//       -->  PAYLOAD_SAMJHO=>EXTRA INFO ADD KARWANA AUR DENA LIKE ISME PAYLOAD SE ARRAY MEIN ELEMENT PUSH AND DELETE
//         -->  REDUSER-->MEIN ACTION.PAYLOAD SE KHELA HOTA HAI

// 2.>AT THE END TODOS ARRAY MEIN LIST SE ITERATE KARWA LO BAS HOGAYA