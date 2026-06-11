import Banner from "../components/Banner";
import Navbar from "../components/Navbar";

function Home() {
  const name = "Joko";

  return (
    <div>
      <Navbar />

      <h1>Homepage</h1>
      <p className="biru">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta,
        similique ipsa inventore tempora perferendis esse tenetur incidunt nemo
        ut? Aliquam!
      </p>

      <Banner name={name} />
    </div>
  );
}

export default Home;
