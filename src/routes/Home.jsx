import Bar from "../components/Bar";
import pfp from "/pfp.jpg";
export default function Home() {
  return (
    <main class="min-h-screen bg-[#050505]">
      <Bar />
      <div class="flex flex-col justify-center items-center min-h-screen font-black text-center">
        <div class="flex flex-row items-center justify-center space-x-8">
          <img
            src={pfp}
            alt="Bitabyte's pfp"
            class="aspect-square w-40 h-40 md:w-80 md:h-80 rounded-full shadow-lg shadow-[#046a75] object-cover"
          />
          <h1 class="text-8xl md:text-9xl font-black font-stretch-extra-expanded text-center text-transparent bg-clip-text bg-linear-to-r from-[#00ffff] from-10% via-[#029696] via-50% to-[#015959] to-90% opacity-90">
            BITABYTE
          </h1>
        </div>
        <div>
          <p class="text-xl italic text-cyan-500 font-stretch-extra-expanded">
            {" "}
            learning by building{" "}
          </p>
        </div>
      </div>
    </main>
  );
}
