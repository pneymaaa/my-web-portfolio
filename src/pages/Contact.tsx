const Contact = () => {
  return (
    <section className="section">
      <div className="container stack">
        <div className="section-header">
          <p className="eyebrow">Contact</p>
          <h2>Mari bekerjasama</h2>
          <p className="lede">
            Ceritakan kebutuhan Anda, saya akan merespons secepatnya untuk mendiskusikan scope, timeline, dan
            ekspektasi.
          </p>
        </div>
        <div className="card contact-card">
          <form className="form" action="https://formspree.io/f/mgegrvwy" method="POST">
            <label>
              Nama
              <input type="text" name="name" placeholder="Nama lengkap" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="you@email.com" required />
            </label>
            <label>
              Pesan
              <textarea name="message" rows={4} placeholder="Apa yang ingin Anda bangun?" required />
            </label>
            <button type="submit" className="btn primary">
              Kirim pesan
            </button>
          </form>
          <div className="contact-info">
            <p>Prefer pesan langsung?</p>
            <a href="mailto:hello@example.com" className="link">
              hello@example.com
            </a>
            <a href="https://www.linkedin.com" className="link" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
