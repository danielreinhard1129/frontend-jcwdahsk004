import { createContext } from "react";
import Component1 from "../components/About/Component1";

interface UserContextType {
  name: string;
}

export const UserContext = createContext<UserContextType | null>(null);

function About() {
  return (
    <UserContext.Provider value={{ name: "Budi" }}>
      <div style={{ border: "2px solid black", padding: "20px" }}>
        <h1>About</h1>

        <Component1 />
      </div>
    </UserContext.Provider>
  );
}

export default About;
