import { createSignal, For } from "solid-js";

export default function Bar() {
  const [links, setLinks] = createSignal([
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contacts", label: "Contacts" },
  ]);

  return (
    <nav class="fixed flex gap-6 top-0 left-0 right-0 z-50 p-5 bg-[#000000]">
      <div class="flex gap-100 justify-between items-center">
        <a href="/" class="text-2xl text-[#069e9e]">
          BITABYTE
        </a>
        <div class="flex gap-6">
          {links().map((link) => {
            return (
              <a href={link.href} class="text-xl text-white">
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
