import { createSignal } from "solid-js";
import { useLocation } from "@solidjs/router";

export default function Bar() {
  const [links] = createSignal([
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contacts", label: "Contacts" },
  ]);
  const location = useLocation();
  return (
    <>
      <nav class="fixed flex gap-2 md:gap-6 top-0 left-0 right-0 z-50 px-5 p-5 md:px-10 bg-[#000000]">
        <div class="flex gap-5 md:gap-100 justify-between items-center">
          <a href="/" class="text-base md:text-3xl text-[#069e9e]">
            BITABYTE
          </a>
          <div class="flex gap-2 md:gap-6">
            {links().map((link) => {
              return (
                <a
                  href={link.href}
                  classList={{
                    "text-white/60": location.pathname !== link.href,
                    "text-white": location.pathname === link.href,
                  }}
                  class="hover:text-cyan-500 text-sm md:text-lg"
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
