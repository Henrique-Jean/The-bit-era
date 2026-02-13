import { motion } from "framer-motion";
import { StorySection } from "./components/StorySection";


function App () {
  return (
    <div className="bg-black text-white scanline">

      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden">

        <motion.div
          initial={{opacity: 0, scale: 0.5 }}
          animate={{opacity: 1, scale: 1 }}
          transition={{duration: 1}}
          className="z-10 text-center"
        >

          <h1 className="font-pixel text-5xl md:text-7xl mb-4 text-green-400 animate-pulse">
            INSERT COIN
          </h1>

          <p className="text-gray-400 text-xl font-pixel mt-8">SCROLL TO START</p>
        </motion.div>

        <div className="absolute inset-0 grid grid-cols-12 gap-1 opacity-20 pointer-events-none">
          {[...Array(100)].map((_, i) =>(
            <div key={i} className="bg-green-900/20 aspect-square rounded-sm" />
          ))}
        </div>
      </section>


      <StorySection
        year="1983"
        title="8-bit ERA"
        description="Imagination filled in the gaps. With only 256 colors and square sprites, legends like Mario and Zelda were born. Gameplay was king."
        image="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80"
        color="#4ade80"
        align="left"
      />

      <StorySection
        year="1990"
        title="CONSOLE WARS"
        description="War declared: Nintendo vs. Sega. Blast Processing, Mode 7, and unforgettable soundtracks. Games became fast and colorful."
        image="https://images.unsplash.com/photo-1523843268911-45a882919fec?auto=format&fit=crop&q=80"
        color="#a855f7"
        align="right"
      />

      <StorySection
        year="1996"
        title="POLY REVOLUTION"
        description="The world gained depth. The Z-axis changed everything with PlayStation and N64. We learned to control the camera and explore open worlds"
        image="https://unsplash.com/pt-br/fotografias/controlador-de-jogo-preto-e-cinza-P8ERfhQ_mq4"
        color="#f43f5e"
        align="left"
      />

      <StorySection
        year="2024"
        title="RAY TRACING"
        description="Photorealism, 4K, and virtual reality. The line between film and game has disappeared. The only limit now is your graphics card."
        image="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80"
        color="#38bdf8"
        align="right"
      />

      <section className="h-[50vh] flex flex-col items-center justify-center bg-black border-t border-white/10">
          <h2 className="font-pixel text-6xl text-red-600 mb-4">GAME OVER</h2>
          <div className="flex gap-4 text-gray-500 font-pixel text-xs">
            <span>CREDITS</span>
            <span>SCORE: 999999</span>
          </div>

          <button className="mt-8 px-8 py-3 border-2 border-white font-pixel hover:text-black hover:bg-white transition-colors">
            TRY AGAIN
          </button>
      </section>

    </div>
  );
}

export default App;