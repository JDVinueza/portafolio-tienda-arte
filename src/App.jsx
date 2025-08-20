import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import { Home } from "./views/landing/Home"
import { Gallery } from "./views/gallery/Gallery"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        {/*  <nav>
          <Link to="/">Inicio</Link> | <Link to="/gallery">Ver portafolio</Link> | <Link to="/">Comprar arte</Link> | <Link to="/">Encargar obra</Link>
        </nav> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>
    </>
  )
}

export default App
