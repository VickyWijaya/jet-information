export default function CompareTable({ jet1, jet2 }) {
  const rows = [
    { label: "Country", key: "country" },
    { label: "Role", key: "role" },
    { label: "Generation", key: "generation" },
    { label: "Crew", key: "crew" },
    { label: "Engine", key: "engine" },
    { label: "Thrust", key: "thrust" },
    { label: "Radar", key: "radar" },
    { label: "Avionics", key: "avionics" },
    { label: "Max Speed", key: "maxSpeed" },
    { label: "Service Ceiling", key: "serviceCeiling" },
    { label: "Combat Range", key: "combatRange" },
    { label: "Ferry Range", key: "ferryRange" },
    { label: "Payload", key: "payload" },
    { label: "RCS", key: "rcs" },
    { label: "Weapons", key: "weapons" }
  ];

  return (
    <section className="compare-card">
      <h2>{jet1.name} vs {jet2.name}</h2>
      <table className="table-compare">
        <thead>
          <tr>
            <th>Specification</th>
            <th style={{ color: '#00e0ff', textShadow: '0 0 5px #00e0ff' }}>{jet1.name}</th>
            <th style={{ color: '#ff6b35', textShadow: '0 0 5px #ff6b35' }}>{jet2.name}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Image</td>
            <td><img src={jet1.image} alt={jet1.name} className="table-jet-image" /></td>
            <td><img src={jet2.image} alt={jet2.name} className="table-jet-image" /></td>
          </tr>
          {rows.map((row) => (
            <tr key={row.key}>
              <td>{row.label}</td>
              <td style={{ background: 'rgba(0, 224, 255, 0.05)', borderLeft: '3px solid #00e0ff' }}>
                {Array.isArray(jet1[row.key]) ? jet1[row.key].join(", ") : jet1[row.key]}
              </td>
              <td style={{ background: 'rgba(255, 107, 53, 0.05)', borderLeft: '3px solid #ff6b35' }}>
                {Array.isArray(jet2[row.key]) ? jet2[row.key].join(", ") : jet2[row.key]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="analysis">
        Perbandingan komprehensif ini membantu menilai kemampuan misi, avionik, jangkauan, dan kapasitas beban tiap jet.
      </p>
    </section>
  );
}