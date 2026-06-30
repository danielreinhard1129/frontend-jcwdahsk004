import { useReducer } from "react";

interface CounterState {
  count: number;
}

interface CounterAction {
  type: "increment" | "decrement";
  payload: number;
}

function reducer(state: CounterState, action: CounterAction) {
  switch (action.type) {
    case "increment":
      return { count: state.count + action.payload };
    case "decrement":
      return { count: state.count - action.payload };
  }
}

function UseReducerPage() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <h1>Use Reducer</h1>

      <hr />

      <button onClick={() => dispatch({ payload: 2, type: "decrement" })}>
        Decrement
      </button>

      <p>{state.count}</p>

      <button onClick={() => dispatch({ payload: 2, type: "increment" })}>
        Increment
      </button>
    </div>
  );
}

export default UseReducerPage;
