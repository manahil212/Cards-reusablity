import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom'
import Navbar from "./Components/Navbar"
import Herosection from "./Components/Herosection"
import Cards from "./Components/Cards"
import ProductDetai from './Components/ProductDetai'
import Footer from './Components/Footer'
import './App.css'

function App() {
  return (
    <> 
    <BrowserRouter>
    <Navbar/> 
      <Routes>
        {/* home pr herosection */}
        <Route path="/" element={<Herosection />} />
        {/* shop all pr card section */}
        <Route path="/ShopAll" element={<Cards />} />
        {/* product detail ka route */}
         <Route path="/Product/:id" element={<ProductDetai />} />
         {/* aboutus pr footer section */}
         <Route path="/Aboutus" element={<Footer />} />


      </Routes>
    </BrowserRouter>
    
   
      </>
  )
}

export default App
