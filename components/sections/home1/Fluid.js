"use client";
import Link from "next/link";
export default function Fluid() {
  return (
    <>
      <section className="fluid-section-one">
        <div className="outer-container clearfix">
          <div className="content-column">
            <div
              className="icon-box"
              style={{
                backgroundImage: "url(assets/images/icons/icon-4.png)",
              }}></div>
            <div className="inner-column">
              <div className="sec-title">
                <h2>Pilihan Favorit Pelanggan</h2>
                <div className="separate"></div>
                <div className="text">
                  Bingung mau coba yang mana? Ini adalah tiga varian yang paling
                  dicintai oleh keluarga Mendha Milk. Sempurna untuk memulai
                  hari sehat Anda.
                </div>
              </div>

              <div className="button-box">
                <Link href="menu" className="theme-btn btn-style-two clearfix">
                  <span className="icon"></span>All Product
                </Link>
              </div>
            </div>
          </div>

          <div
            className="image-column"
            style={{
              backgroundImage: "url(assets/images/resource/favorite.png)",
            }}>
            <figure className="image-box">
              <img src="assets/images/resource/favorite.png" alt="" />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
