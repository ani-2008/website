import { createSignal } from "solid-js";
import { FaBrandsGithub, FaBrandsXTwitter, FaBrandsDiscord } from "solid-icons/fa";
import Bar from "../components/Bar";

export default function Contacts() {
  return (
    <main class="min-h-screen bg-[#050505]">
      <Bar />
      <div class="min-h-screen pt-32 pb-16 px-6 max-w-4xl mx-auto flex flex-col gap-6">
        <div>
          <h1 class="text-4xl md:text-5xl font-black text-white underline underline-offset-8 decoration-4 decoration-sky-500 ">
            Connect
          </h1>
        </div>

        <div class="flex flex-col gap-6">
          <div class="group">
            <a
              href="https://github.com/ani-2008"
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-4 p-4 w-1/2 rounded-xl bg-[#333636] border border-white/10 hover:border-[#068a8a]"
            >
              <div class="flex items-center justify-center">
                <FaBrandsGithub size={64} />
              </div>
              <div class="">
                <h3 class="text-3xl text-white group-hover:text-sky-500 transition-colors">
                  Github
                </h3>
                <p class="text-sm text-white/50">@ani-2008</p>
              </div>
            </a>
          </div>
          <div class="group">
            <a
              href="https://x.com/_bitabyte/"
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-4 p-4 w-1/2 rounded-xl bg-[#333636] border border-white/10 hover:border-[#068a8a]"
            >
              <div class="flex items-center justify-center">
                <FaBrandsXTwitter size={64} />
              </div>
              <div class="">
                <h3 class="text-3xl text-white group-hover:text-sky-500 transition-colors">
                  X
                </h3>
                <p class="text-sm text-white/50">@_bitabyte</p>
              </div>
            </a>
          </div>
          </div>
            <div class="group">
              <a
                href="https://discord.com/users/1131197299297636404"
                target="_blank"
                rel="noreferrer"
                class="flex items-center gap-4 p-4 w-1/2 rounded-xl bg-[#333636] border border-white/10 hover:border-[#068a8a]"
              >
              <div class="flex items-center justify-center">
                <FaBrandsDiscord size={64} />
              </div>
              <div class="">
                <h3 class="text-3xl text-white group-hover:text-sky-500 transition-colors">
                  Discord 
                </h3>
                <p class="text-sm text-white/50">@_bitabyte_</p>
              </div>
            </a>
          </div>

      </div>
    </main>
  );
}
