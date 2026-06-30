import useCounter from "../hooks/useCounter";

function UseCustomHookPage() {
  const { count, decrement, increment } = useCounter();

  return (
    <div>
      <h1>Use Custom Hook</h1>

      <hr />

      <button onClick={decrement}>Decrement</button>
      <p>{count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default UseCustomHookPage;
