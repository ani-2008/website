import Bar from "../components/Bar";
export default function About() {
  return (
    <main class="bg-[#0a0a0a]">
      <Bar />
      <div class="min-h-screen pt-32 pb-16 px-6 max-w-4xl mx-auto">
        <header class="mb-16">
          <h1 class="font-black text-5xl text-white tracking-tighter underline underline-offset-8 decoration-4 decoration-sky-500 ">
            About Me
          </h1>
        </header>

        <div class="prose prose-lg">
          <p class="text-[#cacccc] leading-relaxed mb-8 tracking-tighter text-xl">
            A high school grad, diving into computer science. I like learning by
            building small systems and tools. Curious, passionate, and always
            trying to understand how things work.
          </p>
        </div>

        <div>
          <h2 class="font-black text-3xl text-white tracking-tighter border-b border-white/10 mt-12 mb-6 pb-2">
            What I do
          </h2>
          <ul class="space-y-4 marker:text-sky-500 list-disc text-[#cacccc]">
            <li>
              <strong>Exploring Systems and Low-Level Programming </strong> I
              love figuring out how computers work under the hood
            </li>
            <li>
              <strong>Mastering DSA</strong> Diving deep in DSA to build a solid
              foundation in problem-solving
            </li>
            <li>
              <strong>Web dev</strong> Learning Web dev for past 3 days &lpar;
              from 15th of June 2026, today is 18th &rpar; by building this
              website lol
            </li>
          </ul>
        </div>
        <h2 class="font-black text-3xl text-white tracking-tighter border-b border-white/10 mt-12 mb-6 pb-2">
          Tech Stack
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
          {["C", "C++", "Python", "Bash", "SolidJS", "Git"].map((lang) => (
            <p class="border rounded-lg tracking-tighter border-white/10 p-4 text-xl justify-center text-center bg-white/5 font-mono text-white hover:text-black hover:bg-linear-to-r from-[#05a3a3] via-[#06c2c2] to-[#00ffff]">
              {lang}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}
