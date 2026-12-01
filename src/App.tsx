import { Routes, Route } from "react-router"

import Home from "./Pages/Home.tsx"
import Contact from "./Pages/Contact.tsx"
import About from "./Pages/About.tsx"
import Projects from "./Pages/Projects.tsx"
import Blog from "./Pages/Blog.tsx"
import Navbar from "./components/Custom/ui/Navbar.tsx"
import "./Pages/pages.css"

export function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* <Route element={<Layout />} /> */}
        <Route index element={<Home />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/About" element={<About />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
