import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)
  const [first, setfirst] = useState(0)
  const [color, setcolor] = useState(0)

  // run on every render
  // useEffect(() => {
  //   alert("EVERY RENDER.........")
  // })

  // run only on first render.
  // useEffect(() => {
  //   alert("hey boy welcome to my page..... Brother")
  // }, [])

  // run when the count (any certain value) is changed.
  useEffect(() => {
    alert("The count was changed")
    setcolor(color+1)
  }, [count])

  // run when the first is changed.
  // useEffect(() => {
  //   alert("hey i am the first.........")
  // }, [first])
  

  return (
    <>
    <Navbar color={"cyan" + " blue" + color}/>
    <div>the count is {count}</div>
      <button onClick={()=>{setCount(count+1)}}>click here</button>
    </>
  )
}

export default App
