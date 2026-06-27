import { PARKS } from "./data";

interface Props {
  onSelectPark: (parkId: string) => void;
  onBack: () => void;
  discoveries: string[];
}

export function MapScreen({ onSelectPark, onBack, discoveries }: Props) {
  return (
    <div className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: "#F7F9F4", fontFamily: "Nunito, sans-serif" }}>

      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-12 pb-4">
        <button onClick={onBack}
          className="rounded-2xl flex items-center justify-center transition-all active:scale-95"
          style={{ width: 40, height: 40, background: "white", border: "2px solid #E8F5E9", cursor: "pointer" }}>
          <span style={{ fontSize: 18 }}>←</span>
        </button>
        <div>
          <div style={{ fontSize: 20, fontWeight: 900, color: "#1A3A1A" }}>Mapa de Aventuras</div>
          <div style={{ fontSize: 12, color: "#5A7A5A", fontWeight: 700 }}>Elige tu destino 🗺️</div>
        </div>
      </div>

      {/* Illustrated Panama Map */}
      <div className="mx-5 rounded-3xl overflow-hidden relative"
        style={{ height: 240, background: "linear-gradient(135deg, #E3F2FD 0%, #B3E5FC 30%, #E8F5E9 60%, #C8E6C9 100%)", border: "3px solid #B2DFDB" }}>

        {/* Ocean labels */}
        <div className="absolute" style={{ top: 12, left: 10, fontSize: 10, color: "#1565C0", fontWeight: 800, opacity: 0.7 }}>
          OCÉANO<br/>PACÍFICO
        </div>
        <div className="absolute" style={{ top: 12, right: 10, fontSize: 10, color: "#1565C0", fontWeight: 800, opacity: 0.7, textAlign: "right" }}>
          MAR<br/>CARIBE
        </div>

        {/* Panama shape (simplified) */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 390 240" preserveAspectRatio="none">
          <path
            d="M30,140 Q60,100 100,110 Q130,90 160,105 Q190,95 220,100 Q260,90 300,100 Q330,95 360,110 Q380,120 370,140 Q360,160 340,155 Q310,150 280,155 Q250,158 220,155 Q190,158 160,153 Q130,150 100,155 Q70,160 50,155 Q30,150 30,140Z"
            fill="#8BC34A"
            opacity="0.4"
          />
          {/* Canal */}
          <line x1="210" y1="95" x2="215" y2="155" stroke="#29B6F6" strokeWidth="4" opacity="0.6" />
        </svg>

        {/* Canal de Panamá label */}
        <div className="absolute" style={{ top: "50%", left: "52%", transform: "translate(-50%,-50%)", fontSize: 8, color: "#0277BD", fontWeight: 800, textAlign: "center" }}>
          Canal<br/>🚢
        </div>

        {/* Park dots */}
        {PARKS.map((park) => {
          const hasDiscovery = park.animals.some(a => discoveries.includes(a));
          return (
            <button key={park.id}
              onClick={() => onSelectPark(park.id)}
              className="absolute flex flex-col items-center gap-1 transition-all active:scale-90"
              style={{ left: `${park.x}%`, top: `${park.y}%`, transform: "translate(-50%,-50%)", cursor: "pointer", background: "none", border: "none", padding: 0 }}>
              <div className="rounded-2xl flex items-center justify-center shadow-lg"
                style={{ width: 42, height: 42, background: park.color, border: `3px solid white`, position: "relative" }}>
                <span style={{ fontSize: 18 }}>{park.emoji}</span>
                {hasDiscovery && (
                  <div className="absolute -top-1 -right-1 rounded-full flex items-center justify-center"
                    style={{ width: 16, height: 16, background: "#FFD54F", fontSize: 10 }}>✓</div>
                )}
              </div>
              <div className="rounded-xl px-2 py-0.5"
                style={{ background: "white", fontSize: 9, fontWeight: 800, color: park.color, maxWidth: 70, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
                {park.name.length > 16 ? park.name.slice(0, 16) + "…" : park.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Park cards */}
      <div style={{ fontSize: 14, fontWeight: 800, color: "#5A7A5A", padding: "16px 20px 8px" }}>
        Destinos disponibles
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-6 flex flex-col gap-3"
        style={{ scrollbarWidth: "none" }}>
        {PARKS.map((park) => {
          const hasDiscovery = park.animals.some(a => discoveries.includes(a));
          return (
            <button key={park.id}
              onClick={() => onSelectPark(park.id)}
              className="w-full rounded-2xl flex items-center gap-4 transition-all active:scale-98 text-left"
              style={{ padding: "14px 16px", background: "white", border: `2px solid ${hasDiscovery ? park.color : "#E8F5E9"}`, cursor: "pointer", boxShadow: hasDiscovery ? `0 4px 16px ${park.color}30` : "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div className="rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ width: 52, height: 52, background: park.bgColor }}>
                <span style={{ fontSize: 26 }}>{park.emoji}</span>
              </div>
              <div className="flex-1">
                <div style={{ fontSize: 15, fontWeight: 900, color: "#1A3A1A" }}>{park.name}</div>
                <div style={{ fontSize: 12, color: "#5A7A5A", fontWeight: 700 }}>{park.region} • {park.animals.length} animales</div>
                {hasDiscovery && (
                  <div style={{ fontSize: 11, color: park.color, fontWeight: 800, marginTop: 2 }}>⭐ ¡Ya exploraste aquí!</div>
                )}
              </div>
              <div className="rounded-xl flex items-center justify-center"
                style={{ width: 36, height: 36, background: park.color }}>
                <span style={{ fontSize: 16, color: "white" }}>→</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
