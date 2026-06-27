import { useState, useCallback } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { HomeScreen } from "./components/HomeScreen";
import { MapScreen } from "./components/MapScreen";
import { ExplorationScreen } from "./components/ExplorationScreen";
import { ResultScreen } from "./components/ResultScreen";
import { AnimalInfoScreen } from "./components/AnimalInfoScreen";
import { CollectionScreen } from "./components/CollectionScreen";

type Screen =
  | "splash"
  | "home"
  | "map"
  | "exploration"
  | "result"
  | "animalInfo"
  | "collection";

/* ── Android status bar ── */
function AndroidStatusBar({
  dark = false,
}: {
  dark?: boolean;
}) {
  const color = dark ? "rgba(255,255,255,0.9)" : "#1A3A1A";
  const opacity = dark ? 0.9 : 0.7;
  return (
    <div
      className="flex items-center justify-between px-6 flex-shrink-0"
      style={{ height: 28, background: "transparent" }}
    >
      <span
        style={{
          fontSize: 12,
          fontWeight: 800,
          color,
          letterSpacing: 0.2,
        }}
      >
        9:41
      </span>
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
        >
          <rect
            x="0"
            y="8"
            width="3"
            height="4"
            rx="0.5"
            fill={color}
            opacity={opacity}
          />
          <rect
            x="4"
            y="5"
            width="3"
            height="7"
            rx="0.5"
            fill={color}
            opacity={opacity}
          />
          <rect
            x="8"
            y="2"
            width="3"
            height="10"
            rx="0.5"
            fill={color}
            opacity={opacity}
          />
          <rect
            x="12"
            y="0"
            width="3"
            height="12"
            rx="0.5"
            fill={color}
            opacity={opacity}
          />
        </svg>
        {/* Wifi */}
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
        >
          <path
            d="M8 10 L8 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            opacity={opacity}
          />
          <path
            d="M5 7.5 Q8 5 11 7.5"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity={opacity}
          />
          <path
            d="M2.5 5 Q8 1 13.5 5"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity={opacity}
          />
        </svg>
        {/* Battery */}
        <svg
          width="24"
          height="12"
          viewBox="0 0 24 12"
          fill="none"
        >
          <rect
            x="0.5"
            y="0.5"
            width="20"
            height="11"
            rx="2.5"
            stroke={color}
            strokeWidth="1.2"
            opacity={opacity}
          />
          <rect
            x="2"
            y="2"
            width="15"
            height="8"
            rx="1.5"
            fill={color}
            opacity={opacity}
          />
          <rect
            x="21"
            y="3.5"
            width="2.5"
            height="5"
            rx="1"
            fill={color}
            opacity={opacity * 0.6}
          />
        </svg>
      </div>
    </div>
  );
}

/* ── Android nav bar (home indicator) ── */
function AndroidNavBar({ dark = false }: { dark?: boolean }) {
  const color = dark
    ? "rgba(255,255,255,0.35)"
    : "rgba(26,58,26,0.2)";
  return (
    <div
      className="flex items-center justify-center flex-shrink-0"
      style={{
        height: 24,
        background: "transparent",
        paddingBottom: 4,
      }}
    >
      <div
        className="rounded-full"
        style={{ width: 120, height: 5, background: color }}
      />
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [selectedPark, setSelectedPark] = useState<
    string | null
  >(null);
  const [lastAnimalId, setLastAnimalId] = useState<
    string | null
  >(null);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [discoveries, setDiscoveries] = useState<string[]>([
    "quetzal",
    "aguila-arpía",
    "mono-aullador",
  ]);
  const [points, setPoints] = useState(110);
  const [infoAnimalId, setInfoAnimalId] = useState<
    string | null
  >(null);

  const handleSplashDone = useCallback(
    () => setScreen("home"),
    [],
  );
  const handleStart = useCallback(() => setScreen("map"), []);
  const handleCollection = useCallback(
    () => setScreen("collection"),
    [],
  );

  const handleSelectPark = useCallback((parkId: string) => {
    setSelectedPark(parkId);
    setScreen("exploration");
  }, []);

  const handleResult = useCallback(
    (animalId: string, correct: boolean) => {
      setLastAnimalId(animalId);
      setLastCorrect(correct);
      if (correct)
        setDiscoveries((prev) =>
          prev.includes(animalId) ? prev : [...prev, animalId],
        );
      setPoints((prev) => prev + (correct ? 50 : 10));
      setScreen("result");
    },
    [],
  );

  const handleInfo = useCallback((animalId: string) => {
    setInfoAnimalId(animalId);
    setScreen("animalInfo");
  }, []);

  /* ── helpers ── */
  const isSplash = screen === "splash";
  const isDark = isSplash || screen === "exploration";

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: "#0D1F0D", minHeight: "100vh" }}
    >
      {/* ════ Android device frame ════ */}
      <div
        style={{
          width: 390,
          height: 844,
          maxWidth: "100vw",
          maxHeight: "100dvh",
          borderRadius: 44,
          background: "#F7F9F4",
          fontFamily: "Nunito, sans-serif",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow:
            "0 0 0 2px rgba(255,255,255,0.08), 0 0 0 10px #111, 0 32px 80px rgba(0,0,0,0.7)",
          position: "relative",
        }}
      >
        {/* Punch-hole camera (Android) */}
        {!isSplash && (
          <div
            style={{
              position: "absolute",
              top: 8,
              left: "50%",
              transform: "translateX(-50%)",
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#000",
              zIndex: 100,
            }}
          />
        )}

        {/* Status bar — hidden on splash (it manages its own layout) */}
        {!isSplash && <AndroidStatusBar dark={isDark} />}

        {/* ── Screen content ── */}
        <div className="flex-1 overflow-hidden relative">
          {screen === "splash" && (
            <SplashScreen onDone={handleSplashDone} />
          )}

          {screen === "home" && (
            <HomeScreen
              onStart={handleStart}
              onCollection={handleCollection}
              discoveries={discoveries}
            />
          )}

          {screen === "map" && (
            <MapScreen
              onSelectPark={handleSelectPark}
              onBack={() => setScreen("home")}
              discoveries={discoveries}
            />
          )}

          {screen === "exploration" && selectedPark && (
            <ExplorationScreen
              parkId={selectedPark}
              onBack={() => setScreen("map")}
              onResult={handleResult}
              discoveries={discoveries}
            />
          )}

          {screen === "result" && lastAnimalId && (
            <ResultScreen
              animalId={lastAnimalId}
              correct={lastCorrect}
              points={points}
              onContinue={() => setScreen("map")}
              onInfo={handleInfo}
            />
          )}

          {screen === "animalInfo" && infoAnimalId && (
            <AnimalInfoScreen
              animalId={infoAnimalId}
              onBack={() =>
                lastAnimalId === infoAnimalId
                  ? setScreen("result")
                  : setScreen("collection")
              }
              onContinue={() => setScreen("map")}
            />
          )}

          {screen === "collection" && (
            <CollectionScreen
              onBack={() => setScreen("home")}
              discoveries={discoveries}
              points={points}
              onAnimalInfo={(id) => {
                setInfoAnimalId(id);
                setScreen("animalInfo");
              }}
            />
          )}
        </div>

        {/* ── Bottom tab navigator (dentro del dispositivo) ── */}
        {!isSplash && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              padding: "8px 8px 4px",
              background: "#ffffff",
              borderTop: "1.5px solid #E8F5E9",
              boxShadow: "0 -4px 20px rgba(61,139,55,0.08)",
            }}
          >
            {(
              [
                { id: "home", icon: "🏠", label: "Inicio" },
                { id: "map", icon: "🗺️", label: "Mapa" },
                {
                  id: "exploration",
                  icon: "🔍",
                  label: "Explorar",
                },
                {
                  id: "collection",
                  icon: "📖",
                  label: "Colección",
                },
              ] as { id: Screen; icon: string; label: string }[]
            ).map((tab) => {
              const active =
                screen === tab.id ||
                (tab.id === "exploration" &&
                  screen === "result") ||
                (tab.id === "exploration" &&
                  screen === "animalInfo");
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === "exploration") {
                      if (!selectedPark)
                        setSelectedPark("quetzales");
                      setScreen("exploration");
                    } else {
                      setScreen(tab.id);
                    }
                  }}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 2,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "4px 0",
                    borderRadius: 14,
                    transition: "all 0.18s",
                  }}
                >
                  {/* Pill indicator activo */}
                  <div
                    style={{
                      width: active ? 36 : 0,
                      height: 4,
                      borderRadius: 99,
                      background: "#3D8B37",
                      marginBottom: 4,
                      transition:
                        "width 0.25s cubic-bezier(.34,1.56,.64,1)",
                    }}
                  />
                  <span style={{ fontSize: 22, lineHeight: 1 }}>
                    {tab.icon}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      fontFamily: "Nunito, sans-serif",
                      color: active ? "#3D8B37" : "#9E9E9E",
                      transition: "color 0.18s",
                    }}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Android nav bar */}
        <AndroidNavBar dark={isSplash} />
      </div>
    </div>
  );
}