import React from "react";
import store from "./Store";

function Counter() {
  const value = store.getState();

  const update = () => {
    document.querySelector("#count").textContent = store.getState();
  };

  store.subscribe(update);
  
  return (
    <div>
      <h2>
        Count: <span id="count">{value}</span>
      </h2>
      <button onClick={() => store.dispatch({ type: "INCREMENT" })}>
        Increment
      </button>
      <button onClick={() => store.dispatch({ type: "DECREMENT" })}>
        Decrement
      </button>
    </div>
  );
}

export default Counter;
