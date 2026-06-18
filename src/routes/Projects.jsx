import Bar from "../components/Bar";
import { createSignal } from "solid-js";
import { FaBrandsGithub } from "solid-icons/fa";
export default function Projects() {
  const [PROJECTS] = createSignal([
    {
      name: "TSH",
      href: "https://github.com/ani-2008/tsh",
      desc: "A simple shell written in C",
      star: 3,
      fork: 0,
      lang: "C",
    },
    {
      name: "WebServer",
      href: "https://github.com/ani-2008/webserver",
      desc: "A GET only, single threaded webserver",
      star: 2,
      fork: 0,
      lang: "C",
    },
    {
      name: "BrainFuck-Interpreter",
      href: "https://github.com/ani-2008/Brainfuck-Interpreter",
      desc: "A simple brainfuck interpreter",
      star: 1,
      fork: 0,
      lang: "C",
    },
    {
      name: "MyAlloc",
      href: "https://github.com/ani-2008/myalloc",
      desc: "A simple memory allocator built to learn malloc under-hood",
      star: 1,
      fork: 0,
      lang: "C",
    },
    {
      name: "BEX",
      href: "https://github.com/ani-2008/bex",
      desc: "A Boolean expression evaluator using recursive descent parsing",
      star: 1,
      fork: 0,
      lang: "C",
    },
  ]);
  return (
    <main class="min-h-screen bg-[#050505]">
      <Bar />
      <div class="min-h-screen font-black pt-32 pb-16 px-6 max-w-4xl mx-auto">
        <h1 class="text-4xl md:text-5xl font-black mb-6 tracking-tighter text-white underline underline-offset-8 decoration-4 decoration-cyan-500">
          Projects
        </h1>
        <p class="text-[#cacccc] mb-16 mt-4">
          Simple projects I have built for learning different things
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS().map((project) => {
            return (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                class="group flex flex-col justify-between p-6 font-mono rounded-2xl border border-white/5 bg-[#333636] hover:border-sky-500"
              >
                <div>
                  <div class="flex items-start justify-between mb-4">
                    <h2 class="text-white flex items-center gap-3 group-hover:text-sky-500/80">
                      <FaBrandsGithub size={64} />
                      {project.name}
                    </h2>
                  </div>
                  <p class="text-[#cacccc] mb-6 p-4 leading-relaxed">
                    {" "}
                    {project.desc}{" "}
                  </p>
                </div>
                <div class="flex items-center gap-6 mt-auto pt-4 border-t border-white/5">
                  <p class="text-white text-sm">{project.lang}</p>
                  <p class="text-white items-center text-sm">
                    {" "}
                    star: {project.star}{" "}
                  </p>
                  <p class="text-white items-center text-sm">
                    {" "}
                    fork: {project.fork}{" "}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </main>
  );
}
