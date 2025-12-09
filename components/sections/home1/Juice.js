"use client";
import Link from "next/link";
export default function Juice() {
  return (
    <>
      {/* Juice Section */}
      <section className="juice-section">
        <div className="section-text">yummy</div>
        <div
          className="pattern-layer"
          style={{
            backgroundImage: "url(assets/images/background/1.png)",
          }}></div>
        <div
          className="pattern-layer-two"
          style={{
            backgroundImage: "url(assets/images/resource/juice-glass.png)",
          }}></div>
        <div className="auto-container">
          <div className="row clearfix">
            {/* Image Column */}
            <div className="image-column col-lg-7 col-md-12 col-sm-12">
              <div className="inner-column">
                <div className="image">
                  <img src="assets/images/resource/farm.png" alt="" />
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="content-column col-lg-5 col-md-12 col-sm-12">
              <div className="inner-column">
                {/* Sec Title */}
                <div className="sec-title">
                  <div className="title">Pilihan Terbaik untuk Kesehatan</div>
                  <h2>
                    Kebaikan Murni dari <span className="theme_color">Peternakan Kami</span>
                  </h2>
                  <div className="separate"></div>
                  <div className="text">
                    Nikmati kebaikan alami dari susu kambing segar yang kaya
                    akan kalsium, protein, dan vitamin. Diproses higienis tanpa
                    bahan pengawet, cocok untuk menjaga stamina dan imun tubuhmu
                    setiap hari.
                  </div>
                </div>
                <Link href="menu" className="theme-btn btn-style-two clearfix">
                  <span className="icon"></span>Pesan Sekarang
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Juice Section */}
    </>
  );
}
