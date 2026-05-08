import { Link } from "react-router-dom";

export default function JetCard({ jet }) {
  return (
    <Link to={`/jet/${jet.id}`} className="card">
      <img src={jet.image} alt={jet.name} />
      <h3>{jet.name}</h3>
      <p>Gen {jet.generation}</p>
      <div className="jet-stats">
        <span>RCS: {jet.rcs}</span>
        <span>Speed: {jet.maxSpeed}</span>
      </div>
    </Link>
  );
}