import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from "./Components/Card";

// Image component import karein (agar Next.js use kar rahe hain)
// import Image from "next/image";
// Ya phir normal <img> tag use karein

function App() {
  const [count, setCount] = useState(0);

  const myobj = {
    name: "haider",
    age: 25,
  };
  const myArr = [1, 2, 3, 4];

  return (
    <>
      <div className="w-full min-h-screen">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
            <Card userName="Card No 1" btnTex="Show more" />
            <Card userName="Card No 2" btnTex="Show more" />
            <Card userName="Card No 3" btnTex="Show more" />
            <Card userName="Card No 4" btnTex="Show more" />
            <Card userName="Card No 5" btnTex="Show more" />
            <Card userName="Card No 6" btnTex="Show more" />
            <Card userName="Card No 7" btnTex="Show more" />
            <Card userName="Card No 8" btnTex="Show more" />
            <Card userName="Card No 9" btnTex="Show more" />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
