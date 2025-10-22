import React from "react";

const App = () => {
  return (
    <div>
      <header className="header">
        <div className="container header-container">
          <div className="header-links-wrapper">
            <nav className="header-nav">
              <ul className="header-links">
                <li>
                  <a className="header-link" href="#">
                    HIZMATLAR
                  </a>
                </li>
                <li>
                  <a className="header-link" href="#">
                    DORILAR
                  </a>
                </li>
                <li>
                  <a className="header-link" href="#">
                    ASAL
                  </a>
                </li>
                <li>
                  <a className="header-link" href="#">
                    KONTAKTLAR
                  </a>
                </li>
                <li>
                  <a className="header-link" href="#">
                    BLOK
                  </a>
                </li>
              </ul>
            </nav>
            <a className="orange-button btn" href="#">
              QABULGA YOZILISH
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section>
          <div className="container hero-container">
            <div className="hero-content">
              <h2 className="hero-title">
                Tabiiy davolash usullari yordamida kasalliklardan xalos bo’ling.
              </h2>
              <p className="hero-text">
                Hijoma, manual terapiya, zuluk va turli tabiiy giyohlar eng ko’p
                uchraydigan kasalliklarni yengishda yordam beradi.
                Sog’ligingizni o’z ishining professionallariga ishonib
                topshiring.
              </p>
              <a className="orange-button btnn" href="#">
                QABULGA YOZILISH
              </a>
            </div>
          </div>
        </section>

        {/* HIZMATLAR */}
        <section>
          <div className="container h-container">
            <h2>HIZMATLAR</h2>
          </div>
        </section>

        <section>
          <div className="container hiz-container">
            <div className="hiz-content">
              <h5 className="hiz-title">Hijoma</h5>
              <p className="hiz-text">
                Imom Termiziy Abdulloh ibn Abbos raziyallohu anhumodan rivoyat
                qilgan hadisda rasululloh sallallohu alayhi va sallam dedilar:
                «Sizlar hijoma qiladigan kunlaringizning eng yaxshisi 17, 19 va
                21-kunlardir».
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="container cards-container">
            <div className="card-content">
              <h5 className="cards-title">Manual terapiya</h5>
              <p className="cards-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                ac metus placerat, pellentesque enim ac, rhoncus lectus.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="container cta-container">
            <div className="cta-content">
              <h5 className="cta-title">Zuluk bilan davolash</h5>
              <p className="cta-text">
                Girudoterapiya — ma’lum kasalliklarni dorivor zuluklar yordamida
                davolash usuli.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="container why-container">
            <div className="why-content">
              <h5 className="why-title">Tabiiy dori vositalari</h5>
              <p className="why-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                ac metus placerat, pellentesque enim ac, rhoncus lectus.
              </p>
            </div>
          </div>
        </section>

        <div style={{ display: "none" }} className="container q-container">
          <a className="orange-button" href="#">
            QABULGA YOZILISH
          </a>
        </div>

        <section>
          <div className="container stayle-container">
            <h2 className="stayle-content">Qabulga ro’yxatdan o’ting</h2>
            <div className="stayle">
              <button
                className="buttons"
                style={{
                  width: "214px",
                  height: "42px",
                  backgroundColor: "#de2e54",
                  color: "white",
                }}
              >
                Qo’ng’iroq qilish
              </button>
              <button
                className="buttonss"
                style={{
                  width: "214px",
                  height: "42px",
                  backgroundColor: "#0eb4c1",
                  color: "white",
                }}
              >
                Telegramdan yozish
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-container container">
          <div className="footer-links-wrapper">
            <div className="logo-text"></div>
            <ul className="footer-links">
              <li>
                <a className="footer-link" href="#">
                  HIZMATLAR
                </a>
              </li>
              <li>
                <a className="footer-link" href="#">
                  DORILAR
                </a>
              </li>
              <li>
                <a className="footer-link" href="#">
                  ASAL
                </a>
              </li>
              <li>
                <a className="footer-link" href="#">
                  KONTAKTLAR
                </a>
              </li>
              <li>
                <a className="footer-link" href="#">
                  BLOK
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
