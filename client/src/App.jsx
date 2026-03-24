import JobCarrd from "./Components/JobCarrd"
import Navbar from "./Components/Navbar"
import { Route, Routes } from "react-router-dom"
import Home from "./Components/pages/Home"
import Favourites from "./Components/pages/Favourites"
import About from "./Components/pages/About"

function App() {


  return (  
    <>
    <Navbar />
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}

export default App
