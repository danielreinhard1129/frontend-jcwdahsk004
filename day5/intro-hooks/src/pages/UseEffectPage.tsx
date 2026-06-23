// analogi useEffect spt toko, bayangkan ketika toko buka biasanya kita nyalain lampu, AC, buka jendela dll.
// use effect bisa kita anggap seperti aktifitas yang dijalankan setelah toko dibuka.

import { useEffect, useState } from "react";

function UseEffectPage() {
  const [count, setCount] = useState<number>(0);
  const [number, setNumber] = useState<number>(0);

  const incrementCount = () => {
    setCount(count + 1);
  };

  const incrementNumber = () => {
    setNumber(number + 1);
  };

  // mode 1 : bakalan jalan setiap ada perubahan terhadap props/state.
  useEffect(() => {
    console.log("use effect mode 1 dijalankan");
  });

  // mode 2 : bakalan jalan sekali saja saat halaman dibuka.
  useEffect(() => {
    console.log("use effect mode 2 dijalankan");
  }, []);

  // mode 3 : sama seperti mode 2, tapi kalo ada perubahan di dependencynya, akan dijalankan ulang.
  useEffect(() => {
    console.log("use effect mode 3 dijalankan");
  }, [number]);

  return (
    <div>
      <h1>Use Effect</h1>

      <p>{count}</p>
      <button onClick={incrementCount}>increment count</button>

      <hr />

      <p>{number}</p>
      <button onClick={incrementNumber}>increment number</button>
    </div>
  );
}

export default UseEffectPage;
