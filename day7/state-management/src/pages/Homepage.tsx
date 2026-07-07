import ComponentA from "../components/Homepage/ComponentA";

function Homepage() {
  const name: string = "Budi";

  return (
    <div style={{ border: "2px solid black", padding: "20px" }}>
      <h1>Homepage</h1>
      <ComponentA name={name} />
    </div>
  );
}

export default Homepage;
