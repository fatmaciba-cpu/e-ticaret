import './App.css'
import Ana from './components/Ana'
import Giris from './components/Giris'
import Favorilerim from './components/Favorilerim'
import Header from './Header/Header'
import Sepet from './components/Sepet'
import Ürünler from './components/Ürünler'
import { Routes, Route } from "react-router-dom";

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Ana />} />
        <Route path="/giris" element={<Giris />} />
        <Route path="/favorilerim" element={<Favorilerim />} />
        <Route path="/sepet" element={<Sepet />} />
        <Route path="/ürünler" element={<Ürünler />} />
      </Routes>
    </>
  )
}

export default App
