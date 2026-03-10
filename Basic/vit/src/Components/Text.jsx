import React, { useState, useEffect } from "react";

function Text() {

    const [text, setText] = useState("");
    const [count, setCount] = useState(0);

    useEffect(() => {
        setCount(text.length);
    }, [text]);

    return (
        <div>

            <textarea
                placeholder="Type something..."
                onChange={(e) => setText(e.target.value)}
            />

            <p>Characters: {count}</p>

        </div>
    );
}

export default Text;