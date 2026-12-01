import { Outlet } from "react-router"
import Navbar from "./components/Custom/ui/Navbar"

export default function Layout() {
  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}
