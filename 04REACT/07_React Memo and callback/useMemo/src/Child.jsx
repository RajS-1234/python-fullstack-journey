import React from "react";


const Child = React.memo(({ greet }) => {
    console.log("Child Render");

    return (
        <button onClick={greet}>
            Say Hello
        </button>
    );
});

export default Child;