import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

type NavLink = { label: string; href: string }

const links: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/About" },
  { label: "Projects", href: "/Projects" },
  { label: "Blog", href: "/Blog" },
  { label: "Contact", href: "/Contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <div className="Navbar bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center px-4">
        {/* Brand */}
        <a href="/" className="Brand">
          Michael J. Gross
        </a>

        {/* Desktop links: shown at 600px and up, evenly spaced across remaining width */}
        <ul className="ml-8 hidden flex-1 items-center justify-evenly min-[600px]:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="myLink text-muted-foreground hover:text-foreground text-md font-medium transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger: shown below 600px */}
        <div className="ml-auto min-[600px]:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <ul className="mt-6 flex flex-col gap-1 px-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <SheetClose asChild>
                      <a
                        href={link.href}
                        className="hover:bg-accent hover:text-accent-foreground block rounded-md px-3 py-2 text-base font-medium"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  )
}
