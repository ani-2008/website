import Bar from "../components/Bar";
export default function PageNotFound() {
  return (
    <main class="min-h-screen bg-[#050505] flex flex-col">
      <Bar />
      <div class="flex flex-col flex-1 items-center justify-center">
        <h3 class="text-cyan-500 text-2xl md:text-4xl">404 Page Not Found</h3>
      </div>
    </main>
  );
}
