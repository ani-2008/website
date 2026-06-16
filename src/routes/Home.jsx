import Bar from "../components/Bar";
import pfp from "../../public/pfp.jpg";
function App() {
  return (
    <main class="min-h-screen bg-[#050505]">
      <Bar />
      <div class="justify-center">
        <h1 class="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-linear-to-r from-[#0a0a0a] from-10% via-[#00ffff] via-50% to-[#0a0a0a] to-90% text-center py-70 px-150 opacity-90">
          BITABYTE
        </h1>
      </div>

      <div>
        <img
          src={pfp}
          alt="Bitabyte's pfp"
          class="absolute aspect-square top-40 left-30 rounded-full shadow-lg shadow-[#046a75]"
        />
      </div>
    </main>
  );
}

export default App;
