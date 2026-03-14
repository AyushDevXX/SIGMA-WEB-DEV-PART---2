import fs from "fs/promises"

export const submitAction = async (e) => {
    "use server"
    console.log(e.get("name"), e.get("add"));
    await fs.writeFile("ayush.txt", "nitin came from mars....")
    console.log("the file is printed successfully brother.......");
  }