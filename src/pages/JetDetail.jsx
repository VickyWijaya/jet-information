import { useParams } from "react-router-dom";
import { jets } from "../data/jets";

export default function JetDetail() {
  const { id } = useParams();
  const jet = jets.find((j) => j.id === id);

  if (!jet) return <h1>Jet not found</h1>;

  const specs = [
    { label: "Country", value: jet.country },
    { label: "Role", value: jet.role },
    { label: "Generation", value: jet.generation },
    { label: "First Flight", value: jet.firstFlight },
    { label: "Introduction", value: jet.introduction },
    { label: "Crew", value: jet.crew },
    { label: "Engine", value: jet.engine },
    { label: "Thrust", value: jet.thrust },
    { label: "Radar", value: jet.radar },
    { label: "Avionics", value: jet.avionics },
    { label: "Max Speed", value: jet.maxSpeed },
    { label: "Service Ceiling", value: jet.serviceCeiling },
    { label: "Combat Range", value: jet.combatRange },
    { label: "Ferry Range", value: jet.ferryRange },
    { label: "Payload", value: jet.payload },
    { label: "RCS", value: jet.rcs },
    { label: "Weapons", value: jet.weapons.join(", ") }
  ];

  return (
    <main className="page page-detail">
      <h1 className="page-title">{jet.name}</h1>
      <p className="page-intro">Detail lengkap jet tempur ini dilengkapi spesifikasi utama dan kemampuan operasional.</p>

      <section className="detail-card">
        <img src={jet.image} className="detail-img" alt={jet.name} />
        <div className="spec-panel">
          <div className="spec-group">
            <h3>General</h3>
            <div className="spec-item">
              <span className="spec-label">Country:</span>
              <span className="spec-value">{jet.country}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Role:</span>
              <span className="spec-value">{jet.role}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Generation:</span>
              <span className="spec-value">{jet.generation}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Crew:</span>
              <span className="spec-value">{jet.crew}</span>
            </div>
          </div>

          <div className="spec-group">
            <h3>Performance</h3>
            <div className="spec-item">
              <span className="spec-label">Max Speed:</span>
              <span className="spec-value">{jet.maxSpeed}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Service Ceiling:</span>
              <span className="spec-value">{jet.serviceCeiling}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Combat Range:</span>
              <span className="spec-value">{jet.combatRange}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Ferry Range:</span>
              <span className="spec-value">{jet.ferryRange}</span>
            </div>
          </div>

          <div className="spec-group">
            <h3>Systems</h3>
            <div className="spec-item">
              <span className="spec-label">Engine:</span>
              <span className="spec-value">{jet.engine}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Thrust:</span>
              <span className="spec-value">{jet.thrust}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Radar:</span>
              <span className="spec-value">{jet.radar}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Avionics:</span>
              <span className="spec-value">{jet.avionics}</span>
            </div>
          </div>

          <div className="spec-group">
            <h3>Combat</h3>
            <div className="spec-item">
              <span className="spec-label">Payload:</span>
              <span className="spec-value">{jet.payload}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">RCS:</span>
              <span className="spec-value">{jet.rcs}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Weapons:</span>
              <span className="spec-value">{jet.weapons.join(", ")}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}