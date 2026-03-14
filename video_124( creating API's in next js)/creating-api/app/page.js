"use client"


export default function Home() {

  const handleClick = async () => {
    let data = {
      name:"uman",
      role:"coder"
    }
    let a = await fetch("/api/add", {
      method: "POST", headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    let res = await a.json()
    console.log(res);
  }

  return (
    <>
      <div>
        Next.js Api routes demo
      </div>
      <div className="button my-4">
        <button className="border-2 border-black rounded-md" onClick={handleClick}>click here</button>
      </div>
    </>
  );
}
