import { jets } from "../data/jets";
import JetCard from "../components/JetCard";

export default function Home() {
  return (
    <main className="page page-home">
      <h1 className="page-title">All Fighter Jets</h1>
      <p className="page-intro">
        Temukan jet tempur unggulan dengan perbandingan visual yang bersih, informatif, dan mudah digunakan.
      </p>
      <div className="grid">
        {jets.map((jet) => (
          <JetCard key={jet.id} jet={jet} />
        ))}
      </div>
    </main>
  );
}