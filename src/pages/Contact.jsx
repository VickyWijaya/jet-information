export default function Contact() {
  return (
    <main className="page page-contact">
      <h1 className="page-title">Hubungi Kami</h1>
      <p className="page-intro">
        Punya pertanyaan tentang jet tempur atau aplikasi? Jangan ragu untuk menghubungi kami.
      </p>

      <section className="contact-content">
        <div className="contact-section">
          <h2>Informasi Kontak</h2>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Email:</strong>
              <a href="mailto:info@jetcompare.com">info@jetcompare.com</a>
            </div>
            <div className="contact-item">
              <strong>Telepon:</strong>
              <a href="tel:+62211234567">+62 21 1234 5678</a>
            </div>
            <div className="contact-item">
              <strong>Alamat:</strong>
              <address>
                Jl. Aviation No. 123<br />
                Jakarta Pusat, DKI Jakarta 10110<br />
                Indonesia
              </address>
            </div>
          </div>
        </div>

        <div className="contact-section">
          <h2>Kirim Pesan</h2>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Nama</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subjek</label>
              <input type="text" id="subject" name="subject" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Pesan</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Kirim Pesan</button>
          </form>
        </div>

        <div className="contact-section">
          <h2>Media Sosial</h2>
          <div className="social-links">
            <a href="#" className="social-link">Twitter</a>
            <a href="#" className="social-link">Facebook</a>
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">LinkedIn</a>
          </div>
        </div>
      </section>
    </main>
  );
}