import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Card from "./components/Card"

function App() {
  

  return (
    <>
     <Navbar/>
     <main className="card-container">
      <Card title=" title one" description="description one"/>
      <Card title=" title two" description="description two"/>
      <Card title="this is title three" description="description three"/>
      <Card title=" title four" description="description four"/>
     </main>
     <Footer/>
    </>
  )
}

export default App
