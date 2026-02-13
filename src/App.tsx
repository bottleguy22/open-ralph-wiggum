import { useState, useEffect } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import type { OilInfo } from "./data/oilData";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';



const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [info, setInfo] = useState<OilInfo | null>(null);
  const [oilData, setOilData] = useState<Record<string, OilInfo>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOilData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`${API_BASE_URL}/api/oil-data`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setOilData(data);
      } catch (err) {
        console.error('Error fetching oil data:', err);
        setError('Failed to load oil data. Using offline data.');
        
        // Fallback to a small set of static data
        setOilData({
          "United States": {
            company: "ExxonMobil",
            production: "12.1 million barrels/day",
            marketCap: "$420 billion",
            historicalNotes: "The US oil industry began with the discovery of oil in Pennsylvania in 1859. ExxonMobil has been a major player in the global energy market for over a century."
          },
          "Saudi Arabia": {
            company: "Saudi Aramco",
            production: "10.5 million barrels/day", 
            marketCap: "$2.0 trillion",
            historicalNotes: "Saudi Aramco was founded in 1933 and has since grown to become the world's largest oil company with vast reserves in the Ghawar field."
          }
        });
      } finally {
        setLoading(false);
      }
    };

    fetchOilData();
    
    // Set up periodic refresh every 30 seconds
    const interval = setInterval(fetchOilData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100vh", 
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "20px" }}>🛢️</div>
          <h2 style={{ color: "#1e293b", margin: "0 0 10px 0" }}>Loading Oil Data...</h2>
          <p style={{ color: "#64748b", margin: 0 }}>Connecting to oil data pipeline</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "Arial, sans-serif" }}>
      <div style={{ flex: 1, position: "relative" }}>
        {/* Header */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          padding: "20px",
          background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
          color: "white",
          textAlign: "center",
          zIndex: 10,
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
        }}>
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "bold" }}>🛢️ Interactive World Oil Map</h1>
          <p style={{ margin: "5px 0 0 0", fontSize: "14px", opacity: 0.9 }}>
            {error ? "🔴 Offline Mode - Limited Data Available" : "🟢 Live Data - Click any country to explore oil production"}
          </p>
        </div>

        {/* Map */}
        <div style={{ paddingTop: "100px", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ComposableMap
            projection="geoNaturalEarth1"
            projectionConfig={{
              scale: 147,
            }}
            style={{
              width: "100%",
              height: "100%",
            }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }: { geographies: Array<{ rsmKey: string; properties: { NAME: string } }> }) =>
                geographies.map((geo: { rsmKey: string; properties: { NAME: string } }) => {
                  const countryName = geo.properties.NAME;
                  const hasOilData = oilData[countryName];
                  
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => {
                        setSelectedCountry(countryName);
                        setInfo(oilData[countryName] || null);
                      }}
                      style={{
                        default: {
                          fill: hasOilData ? "#2563eb" : "#D6D6DA",
                          outline: "none",
                          stroke: "#fff",
                          strokeWidth: 0.5,
                        },
                        hover: {
                          fill: hasOilData ? "#1d4ed8" : "#F53",
                          outline: "none",
                          stroke: "#fff",
                          strokeWidth: 1,
                          cursor: "pointer",
                          filter: "brightness(1.1)",
                        },
                        pressed: { fill: "#E42", outline: "none" },
                      }}
                      title={hasOilData ? `${countryName} - Click to see oil data` : `${countryName} - No oil data available`}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
        </div>
      </div>

      {/* Side Panel */}
      <div
        style={{
          width: "380px",
          padding: "0",
          background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
          color: "#1e293b",
          boxShadow: "-2px 0 10px rgba(0,0,0,0.1)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div style={{
          padding: "20px",
          background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
          color: "white"
        }}>
          {selectedCountry ? (
            <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "bold" }}>
              {selectedCountry}
            </h2>
          ) : (
            <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "bold" }}>
              World Oil Data
            </h2>
          )}
        </div>

        <div style={{ padding: "20px", flex: 1 }}>
          {selectedCountry ? (
            info ? (
              <div>
                <div style={{
                  background: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                }}>
                  <h3 style={{ margin: "0 0 15px 0", color: "#3b82f6", fontSize: "16px" }}>
                    🏢 Main Oil Company
                  </h3>
                  <p style={{ margin: 0, fontSize: "18px", fontWeight: "bold", color: "#1e293b" }}>
                    {info.company}
                  </p>
                </div>

                <div style={{
                  background: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                }}>
                  <h3 style={{ margin: "0 0 15px 0", color: "#10b981", fontSize: "16px" }}>
                    📊 Daily Production
                  </h3>
                  <p style={{ margin: 0, fontSize: "16px", color: "#1e293b" }}>
                    {info.production}
                  </p>
                </div>

                <div style={{
                  background: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                }}>
                  <h3 style={{ margin: "0 0 15px 0", color: "#f59e0b", fontSize: "16px" }}>
                    💰 Market Capitalization
                  </h3>
                  <p style={{ margin: 0, fontSize: "16px", color: "#1e293b" }}>
                    {info.marketCap}
                  </p>
                </div>

                {info.companyOverview && (
                  <div style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "12px",
                    marginBottom: "20px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                  }}>
                    <h3 style={{ margin: "0 0 15px 0", color: "#06b6d4", fontSize: "16px" }}>
                      📈 Company Details
                    </h3>
                    <div style={{ fontSize: "14px", color: "#475569" }}>
                      <p style={{ margin: "0 0 8px 0" }}>
                        <strong>Exchange:</strong> {info.companyOverview.Exchange} ({info.companyOverview.Symbol})
                      </p>
                      <p style={{ margin: "0 0 8px 0" }}>
                        <strong>Sector:</strong> {info.companyOverview.Sector}
                      </p>
                      <p style={{ margin: "0 0 8px 0" }}>
                        <strong>Industry:</strong> {info.companyOverview.Industry}
                      </p>
                      <p style={{ margin: "0 0 8px 0" }}>
                        <strong>P/E Ratio:</strong> {info.companyOverview.PERatio}
                      </p>
                      <p style={{ margin: "0 0 8px 0" }}>
                        <strong>Revenue (TTM):</strong> ${info.companyOverview.RevenueTTM ? (parseInt(info.companyOverview.RevenueTTM) / 1000000000).toFixed(1) : 'N/A'}B
                      </p>
                    </div>
                  </div>
                )}

                <div style={{
                  background: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                }}>
                  <h3 style={{ margin: "0 0 15px 0", color: "#8b5cf6", fontSize: "16px" }}>
                    📜 Historical Notes
                  </h3>
                  <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.6", color: "#475569" }}>
                    {info.historicalNotes}
                  </p>
                </div>
              </div>
            ) : (
              <div style={{
                background: "white",
                padding: "30px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "15px" }}>🤷‍♂️</div>
                <h3 style={{ margin: "0 0 10px 0", color: "#64748b", fontSize: "18px" }}>
                  No Oil Data Available
                </h3>
                <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>
                  This country doesn't have oil production data in our database.
                </p>
              </div>
            )
          ) : (
            <div style={{
              background: "white",
              padding: "30px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}>
              <div style={{ fontSize: "48px", marginBottom: "15px" }}>🌍</div>
              <h3 style={{ margin: "0 0 10px 0", color: "#64748b", fontSize: "18px" }}>
                Welcome to the World Oil Map
              </h3>
              <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>
                Click on any highlighted country to explore its oil production data.
              </p>
            </div>
          )}

          <div style={{
            marginTop: "20px",
            padding: "15px",
            background: error ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)",
            borderRadius: "8px",
            fontSize: "12px",
            color: error ? "#dc2626" : "#64748b"
          }}>
            <p style={{ margin: "0", fontWeight: "bold" }}>
              {error ? "⚠️ Connection Status:" : "💡 Tip:"}
            </p>
            <p style={{ margin: "5px 0 0 0" }}>
              {error 
                ? `${error} Data refreshes every 30 seconds.`
                : "Countries with oil data are highlighted in blue. Hover over countries to see if data is available."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
