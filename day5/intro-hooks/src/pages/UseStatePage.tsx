import { useState } from "react";

function UseStatePage() {
  const [person, setPerson] = useState("Budi");

  const handleSwap = () => {
    setPerson("Siti");
  };

  // ======================================================

  const [name, setName] = useState<string>("");
  const [students, setStudents] = useState<string[]>(["budi"]);

  const handleSubmit = () => {
    setStudents((prev) => {
      return [...prev, name];
    });
  };

  return (
    <div>
      <h1>Use State</h1>
      <p>{person}</p>
      <button onClick={handleSwap}>Swap</button>

      <hr />

      <input
        type="text"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <button onClick={handleSubmit}>Submit</button>

      {students.map((student) => {
        return <p>{student}</p>;
      })}
    </div>
  );
}

export default UseStatePage;
