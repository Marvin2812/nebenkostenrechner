"use client";
import { useState } from "react";

export default function Dashboard() {
  const [wohnflaeche, setWohnflaeche] = useState("");
  const [gesamtKosten, setGesamtKosten] = useState("");
  const [ergebnis, setErgebnis] = useState<number | null>(null);

  const berechnen = () => {
    const wf = Number(wohnflaeche);
    const gk = Number(gesamtKosten);
    if (wf > 0 && gk > 0) {
      setErgebnis(gk / wf);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-6 hidden md:block">
        <h2 className="text-xl font-bold mb-8">VermieterTool</h2>
        <nav className="space-y-4 text-gray-300">
          <p className="hover:text-white cursor-pointer">Dashboard</p>
          <p className="hover:text-white cursor-pointer">Wohnungen</p>
          <p className="hover:text-white cursor-pointer">Abrechnungen</p>
          <p className="hover:text-white cursor-pointer">Einstellungen</p>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Nebenkostenrechner
          </h1>
          <div className="bg-white px-4 py-2 rounded-lg shadow text-sm">
            Demo-Modus
          </div>
        </header>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg">
          <p className="text-gray-500 mb-6">
            Berechne die Kosten pro Quadratmeter.
          </p>

          <div className="space-y-4">
            <input
              type="number"
              placeholder="Wohnfläche (m²)"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
              value={wohnflaeche}
              onChange={(e) => setWohnflaeche(e.target.value)}
            />

            <input
              type="number"
              placeholder="Gesamtkosten (€)"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
              value={gesamtKosten}
              onChange={(e) => setGesamtKosten(e.target.value)}
            />

            <button
              onClick={berechnen}
              className="w-full bg-black text-white p-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Berechnen
            </button>
          </div>

          {ergebnis !== null && (
            <div className="mt-6 bg-gray-50 border rounded-xl p-4 text-center">
              <p className="text-gray-600">Kosten pro m²</p>
              <p className="text-2xl font-bold text-gray-800">
                {ergebnis.toFixed(2)} €
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}