import fs from "fs/promises"
import { submitAction } from "@/actions/form";

export default function Home() {

  // const submitAction = async (e) => {
  //   "use server"
  //   console.log(e.get("name"), e.get("add"));
  //   await fs.writeFile("ayush.txt", "nitin came from mars....")
  //   console.log("the file is printed successfully brother.......");
  // }

  return (
    <div className="container py-8">
      <form className="flex flex-col gap-4 items-center justify-center" action={submitAction}>
        <div>
          <label htmlFor="name">name</label>
          <input className="border-2 border-black" type="text" name="name" id="name" placeholder="enter name here" />
        </div>
        <div>
          <label htmlFor="add">address</label>
          <input className="border-2 border-black" type="text" name="add" id="add" placeholder="enter age here" />
        </div>
        <div>
          <button className="border border-black rounded-xl">submit</button>
        </div>
      </form>
    </div>
  );
}
