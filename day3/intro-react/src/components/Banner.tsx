interface BannerProps {
  name: string;
}

function Banner(props: BannerProps) {
  return (
    <div
      style={{
        border: "1px solid black",
        height: "300px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "30px",
      }}
    >
      <p>Welcome, {props.name} </p>
    </div>
  );
}

export default Banner;
