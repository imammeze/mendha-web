"use client";
import Link from "next/link";
export default function Beverage() {
  return (
    <>
      {/* Beverage Section */}
      <section className="beverage-section">
        <div
          className="icon-layer"
          style={{
            backgroundImage: "url(assets/images/resource/beverage.png)",
          }}></div>
        <div className="auto-container">
          {/* Sec Title */}
          <div className="sec-title centered">
            <div className="title">Terbaik Untukmu</div>
            <h2>Produk Kami</h2>
            <p>
              Nikmati berbagai varian MendhaMilk yang menyehatkan dan
              menyegarkan
            </p>
            <div className="separate"></div>
          </div>
          <div className="row clearfix">
            {/* Beverage Column */}
            <div className="beverage-block col-xl-3 col-lg-4 col-md-6 col-sm-12">
              <div className="inner-box">
                <div className="image">
                  <Link href="milkshake">
                    <img
                      src="assets/images/resource/susu-ori.jpg"
                      alt="Product Mendhamilk Original"
                    />
                  </Link>
                </div>
                <div className="lower-content">
                  <h6>
                    <Link href="milkshake">Original</Link>
                  </h6>
                  <div className="products">
                    Susu kambing murni berkualitas tinggi
                  </div>
                </div>
              </div>
            </div>

            {/* Beverage Column */}
            <div className="beverage-block col-xl-3 col-lg-4 col-md-6 col-sm-12">
              <div className="inner-box">
                <div className="image">
                  <Link href="milkshake">
                    <img
                      src="assets/images/resource/susu-coklat.jpg"
                      alt="Product Mendhamilk Coklat"
                    />
                  </Link>
                </div>
                <div className="lower-content">
                  <h6>
                    <Link href="milkshake">Coklat</Link>
                  </h6>
                  <div className="products">
                    Rasa manis alami dengan cita rasa cokelat premium
                  </div>
                </div>
              </div>
            </div>

            {/* Beverage Column */}
            <div className="beverage-block col-xl-3 col-lg-4 col-md-6 col-sm-12">
              <div className="inner-box">
                <div className="image">
                  <Link href="milkshake">
                    <img
                      src="assets/images/resource/susu-strawberry.jpg"
                      alt="Product Mendhamilk Strawberry"
                    />
                  </Link>
                </div>
                <div className="lower-content">
                  <h6>
                    <Link href="milkshake">Strawberry</Link>
                  </h6>
                  <div className="products">
                    Rasa segar strawberry berpadu sempurna dengan kelembutan
                    susu kambing
                  </div>
                </div>
              </div>
            </div>

            {/* Beverage Column */}
            <div className="beverage-block col-xl-3 col-lg-4 col-md-6 col-sm-12">
              <div className="inner-box">
                <div className="image">
                  <Link href="milkshake">
                    <img
                      src="assets/images/resource/susu-melon.jpg"
                      alt="Product Mendhamilk Melon"
                    />
                  </Link>
                </div>
                <div className="lower-content">
                  <h6>
                    <Link href="milkshake">Melon</Link>
                  </h6>
                  <div className="products">
                    Sensasi wangi dan segar melon yang menyatu dengan susu
                    kambing murni
                  </div>
                </div>
              </div>
            </div>

            {/* Beverage Column */}
            <div className="beverage-block col-xl-3 col-lg-4 col-md-6 col-sm-12">
              <div className="inner-box">
                <div className="image">
                  <Link href="milkshake">
                    <img
                      src="assets/images/resource/susu-mangga.jpg"
                      alt="Product Mendhamilk Mangga"
                    />
                  </Link>
                </div>
                <div className="lower-content">
                  <h6>
                    <Link href="milkshake">Mangga</Link>
                  </h6>
                  <div className="products">
                    Kombinasi manis alami buah mangga dan kelezatan susu kambing
                    segar
                  </div>
                </div>
              </div>
            </div>

            {/* Beverage Column */}
            <div className="beverage-block col-xl-3 col-lg-4 col-md-6 col-sm-12">
              <div className="inner-box">
                <div className="image">
                  <Link href="milkshake">
                    <img
                      src="assets/images/resource/susu-moka.jpg"
                      alt="Product Mendhamilk Moka"
                    />
                  </Link>
                </div>
                <div className="lower-content">
                  <h6>
                    <Link href="milkshake">Moka</Link>
                  </h6>
                  <div className="products">
                    Campuran nikmat kopi dan cokelat dalam susu kambing yang
                    kaya rasa
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Button Box */}
          <div className="button-box text-center">
            <Link href="menu" className="theme-btn btn-style-two clearfix">
              <span className="icon"></span>Lihat Semua Produk
            </Link>
          </div>
        </div>
      </section>
      {/* End Beverage Section */}
    </>
  );
}
