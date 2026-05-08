export default function About() {
  return (
    <main className="page page-about">
      <h1 className="page-title">Tentang JetCompare</h1>
      <p className="page-intro">
        JetCompare adalah platform interaktif untuk membandingkan spesifikasi jet tempur dari berbagai generasi dan negara.
      </p>

      <section className="about-content">
        <div className="about-section">
          <h2>Tujuan Aplikasi</h2>
          <p>
            Aplikasi ini dibuat untuk memberikan informasi lengkap tentang jet tempur modern dan klasik,
            membantu pengguna memahami perbedaan teknologi, kemampuan, dan spesifikasi teknis antar pesawat.
            Dari jet generasi 4 hingga 5, kami menyediakan data akurat untuk analisis mendalam.
          </p>
        </div>

        <div className="about-section">
          <h2>Fitur Utama</h2>
          <ul>
            <li><strong>Galeri Jet:</strong> Jelajahi koleksi jet tempur dari berbagai negara</li>
            <li><strong>Detail Lengkap:</strong> Spesifikasi teknis lengkap untuk setiap jet</li>
            <li><strong>Perbandingan:</strong> Bandingkan dua jet secara berdampingan dengan tabel interaktif</li>
            <li><strong>Data Akurat:</strong> Informasi berdasarkan data resmi dan spesifikasi teknis</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Teknologi</h2>
          <p>
            Dibangun menggunakan React dengan routing modern, styling responsif, dan data JSON yang mudah diperbarui.
            Aplikasi ini dirancang untuk performa tinggi dan pengalaman pengguna yang optimal.
          </p>
        </div>

        <div className="about-section">
          <h2>Versi</h2>
          <p>Versi 1.0 - Dirilis Mei 2026</p>
        </div>
      </section>
    </main>
  );
}