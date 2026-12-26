import { useState } from "react";
import { menuLinks } from "../../data";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <nav className="max-w-[1100px] mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-x-5">
        <a href="#home" className="text-xl font-bold link">YG</a>

        <button className="button button-outline lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>

        {/* Small screens: shown only when open. Large screens: always shown. */}
        <ul className={`${open ? "block" : "hidden"} w-full lg:flex lg:w-auto lg:gap-5`}>
          {menuLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setOpen(false)} className="soft block py-2 hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
