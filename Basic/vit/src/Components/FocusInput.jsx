import React, { useRef } from "react";

function FocusInput() {

  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current.focus();
  }

  return (
    <div>

      <input ref={inputRef} placeholder="Enter something..." />
      <button onClick={handleFocus}>Focus Input</button>

    </div>
  );
}

export default FocusInput;