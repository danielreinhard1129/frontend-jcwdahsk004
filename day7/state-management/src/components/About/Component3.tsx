import { useContext } from "react";
import { UserContext } from "../../pages/About";

function Component3() {
  const context = useContext(UserContext);

  return (
    <div style={{ border: "2px solid blue", padding: "20px" }}>
      <h1>Component3</h1>

      <p>{context?.name}</p>
    </div>
  );
}

export default Component3;
