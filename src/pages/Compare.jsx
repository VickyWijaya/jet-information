import { jets } from "../data/jets";
import { useCompareStore } from "../store/useCompareStore";
import CompareTable from "../components/CompareTable";

export default function Compare() {
  const { jet1, jet2, setJet1, setJet2 } = useCompareStore();

  return (
    <main className="page page-compare">
      <h1 className="page-title">Compare Jets</h1>
      <p className="page-intro">
        Pilih dua jet tempur untuk melihat perbandingan performa, payload, dan kemampuan sistem secara berdampingan.
      </p>

      <section className="compare-form">
        <select onChange={(e) => setJet1(jets.find((j) => j.id === e.target.value))}>
          <option value="">Select Jet 1</option>
          {jets.map((j) => (
            <option key={j.id} value={j.id}>
              {j.name}
            </option>
          ))}
        </select>

        <select onChange={(e) => setJet2(jets.find((j) => j.id === e.target.value))}>
          <option value="">Select Jet 2</option>
          {jets.map((j) => (
            <option key={j.id} value={j.id}>
              {j.name}
            </option>
          ))}
        </select>
      </section>

      {jet1 && jet2 && <CompareTable jet1={jet1} jet2={jet2} />}
    </main>
  );
}