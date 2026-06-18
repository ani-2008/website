import { createSignal, For } from "solid-js";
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
      <nav class="fixed flex gap-6 top-0 left-0 right-0 z-50 p-5 px-10 bg-[#000000]">
        <div class="flex gap-100 justify-between items-center">
          <a href="/" class="text-3xl text-[#069e9e]">
            BITABYTE
          </a>
          <div class="flex gap-6">
            {links().map((link) => {
              return (
                <a
                  href={link.href}
                  classList={{
                    "text-white/60": location.pathname !== link.href,
                    "text-white": location.pathname === link.href,
                  }}
                  class="hover:text-cyan-500"
                >
                  {link.label}
                </a>
              );
            })}
            ;
          </div>
        </div>
      </nav>
    </>
  );
}
