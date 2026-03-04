import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// BYX LOGO — ESPN style (you can replace this with your own URL)
const BYX_LOGO =
  "https://upload.wikimedia.org/wikipedia/en/3/3e/The_crest_of_Beta_Upsilon_Chi.png";

const PRESET_PICKS = [
  { big: "Luke Matson", little: "Landon Frank" },
  { big: "Alex Chatterjea", little: "Alec Trillo" },
  { big: "JD Frank", little: "Alex Hart" },
  { big: "Bobby Tacke", little: "Brodie Brockmeier" },
  { big: "Koen Forehand", little: "Will Hansen" },
  { big: "Kent Hosford", little: "Joshua Dendy" },
  { big: "JD Frank", little: "Brady Wetzl" },
  { big: "Wes Glaser", little: "Craig Godwin" },
  { big: "JT Fowinkle", little: "Justin Shipman" },
  { big: "Alex Chatterjea", little: "Gui Bueno" },
  { big: "Javen Jomalon", little: "Jacob Taylor" },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(-1);

  const nextSlide = () => {
    if (currentIndex < PRESET_PICKS.length - 1)
      setCurrentIndex(currentIndex + 1);
  };

  const prevSlide = () => {
    if (currentIndex > -1) setCurrentIndex(currentIndex - 1);
  };

  const resetDraft = () => setCurrentIndex(-1);

  const currentPick = PRESET_PICKS[currentIndex];
  const revealedPicks = PRESET_PICKS.slice(0, currentIndex + 1);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6">
      {/* ESPN‑Style Top Banner */}
      <div className="w-full text-center mb-6">
        <img
          src={BYX_LOGO}
          alt="BYX Logo"
          className="mx-auto"
          style={{ height: 80, opacity: 0.85 }}
        />
        <h1
          className="text-5xl font-extrabold tracking-wider mt-2"
          style={{ color: "#E5E5E5" }}
        >
          2026 BIG / LITTLE DRAFT
        </h1>
        <div
          className="h-1 mx-auto mt-2"
          style={{
            width: 300,
            background:
              "linear-gradient(90deg, #512888 0%, #FFFFFF 50%, #512888 100%)",
          }}
        ></div>
      </div>

      <AnimatePresence mode="wait">
        {/* Intro / Start Screen */}
        {currentIndex === -1 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold mb-4">Welcome to the Draft</h2>
            <button
              onClick={nextSlide}
              className="px-8 py-4 text-2xl font-bold bg-purple-700 hover:bg-purple-800 rounded-xl"
            >
              START THE DRAFT
            </button>
          </motion.div>
        )}

        {/* Draft Pick Reveal */}
        {currentIndex >= 0 && currentIndex < PRESET_PICKS.length && (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-b from-gray-900 to-black border-4 border-purple-700 rounded-3xl p-10 text-center w-full max-w-4xl"
          >
            {/* Pick # */}
            <p className="text-xl text-gray-400">PICK #{currentIndex + 1}</p>

            {/* Names */}
            <div className="flex justify-center items-center gap-8 mt-4">
              {/* Big Name Sliding In */}
              <motion.h2
                key={currentPick.big}
                initial={{ x: -400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -400, opacity: 0 }}
                transition={{ type: "spring", stiffness: 130, damping: 25 }}
                className="text-5xl font-extrabold whitespace-nowrap"
                style={{ textShadow: "0 0 10px rgba(255,255,255,0.7)" }}
              >
                {currentPick.big}
              </motion.h2>

              {/* Arrow/Select */}
              <span className="text-4xl text-purple-600 font-bold">→</span>

              {/* Little Name Sliding In */}
              <motion.h2
                key={currentPick.little}
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 130,
                  damping: 25,
                  delay: 0.1,
                }}
                className="text-5xl font-extrabold whitespace-nowrap"
                style={{ textShadow: "0 0 10px rgba(255,255,255,0.7)" }}
              >
                {currentPick.little}
              </motion.h2>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prevSlide}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg"
              >
                Previous
              </button>
              {currentIndex < PRESET_PICKS.length - 1 ? (
                <button
                  onClick={nextSlide}
                  className="px-4 py-2 bg-purple-700 hover:bg-purple-800 rounded-lg"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={resetDraft}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg"
                >
                  Restart
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Draft Board */}
      {currentIndex >= 0 && (
        <div className="w-full max-w-5xl mt-10">
          <h3 className="text-2xl font-bold mb-4">DRAFT BOARD</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {revealedPicks.map((pick, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-purple-700 p-4 rounded-xl text-center"
              >
                <p className="text-sm text-gray-400">#{i + 1}</p>
                <p className="font-bold text-lg">{pick.big}</p>
                <p className="text-purple-500">→</p>
                <p className="font-bold text-lg">{pick.little}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
