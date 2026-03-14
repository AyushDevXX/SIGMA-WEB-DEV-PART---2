// use client se app ko client side pe run krwaate hai
// "use client"
// import { useState, useEffect } from "react";
import { readFile } from "fs";
import fs from "fs/promises"
import Navbar from "@/components/Navbar";


export default function Home() {

  // const [count, setcount] = useState(0)

  console.log("hey i am syush")
  
  // the operations like (reading file) runs in the server side
  let a = fs.readFile(".gitignore")
  a.then((e)=>{console.log(e.toString())})

  return (
    <>
    <Navbar/>
    hey i am a component
      {/* <div className="h-[200px] w-[230px] text-center bg-yellow-200">i am a {count}
      </div>
      <div className="button bg-sky-400 mx-10 border border-black rounded-xl text-center">
        <button className="bg-red-400 border rounded-2xl" onClick={()=>{setcount(count+1)}}>click me</button>
      </div> */}
    </>
  );
}

