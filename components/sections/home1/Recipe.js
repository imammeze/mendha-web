"use client";
import Link from "next/link";
export default function Recipe() {
  return (
    <>
      {/* Recipe Section */}
      <section className="recipe-section">
        <div className="section-text">yummy</div>
        <div
          className="icon-layer-one"
          style={{
            backgroundImage: "url(assets/images/icons/icon-1.png)",
          }}></div>
        <div
          className="icon-layer-two"
          style={{
            backgroundImage: "url(assets/images/icons/icon-2.png)",
          }}></div>
        <div
          className="icon-layer-three"
          style={{
            backgroundImage: "url(assets/images/icons/icon-3.png)",
          }}></div>
        <div className="auto-container">
          {/* Sec Title */}
          <div className="sec-title centered">
            <div className="title">Best for You</div>
            <h2>Manfaat Medhamilk</h2>
            <div className="separate"></div>
          </div>
          <div className="inner-container">
            <div
              className="circle-layer"
              style={{
                backgroundImage: "url(assets/images/icons/circles.png)",
              }}></div>
            <div className="row clearfix">
              {/* Left Column */}
              <div className="left-column col-lg-5 col-md-6 col-sm-12">
                <div className="inner-column">
                  {/* Recipe Block */}
                  <div className="recipe-block">
                    <div className="inner-box">
                      <div className="icon">
                        <img src="assets/images/resource/recipe-1.png" alt="" />
                      </div>
                      <h6>
                        <Link href="menu">Dijamin 100% Murni</Link>
                      </h6>
                      <div className="text">
                        Susu perah diperas setiap hari di kandang sendiri,
                        sehingga lebih <b>fresh</b> dan
                        <b>terjamin kualitas serta kemurniannya</b>
                      </div>
                    </div>
                  </div>

                  {/* Recipe Block */}
                  <div className="recipe-block">
                    <div className="inner-box">
                      <div className="icon">
                        <img src="assets/images/resource/recipe-2.png" alt="" />
                      </div>
                      <h6>
                        <Link href="menu">Memiliki manfaat lebih banyak</Link>
                      </h6>
                      <div className="text">
                        Susu kambing menjadi rujukan untuk <b>terapi atau pengobatan</b> secara alami serta menjadi <b>solusi menjaga kesehatan</b> keluarga 
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Column */}
              <div className="image-column col-lg-2 col-md-12">
                <div className="inner-column">
                  <div className="image image-recipe">
                    <img src="assets/images/resource/recipe.png" alt="" />
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="right-column col-lg-5 col-md-6 col-sm-12">
                <div className="inner-column">
                  {/* Recipe Block / Style Two */}
                  <div className="recipe-block style-two">
                    <div className="inner-box">
                      <div className="icon">
                        <img src="assets/images/resource/recipe-3.png" alt="" />
                      </div>
                      <h6>
                        <Link href="menu">Lebih gurih dan tasty</Link>
                      </h6>
                      <div className="text">
                        Susu kambing lebih kental sehingga rasanya lebih enak dan tasty
                      </div>
                    </div>
                  </div>

                  {/* Recipe Block / Style Two */}
                  <div className="recipe-block style-two">
                    <div className="inner-box">
                      <div className="icon">
                        <img src="assets/images/resource/recipe-4.png" alt="" />
                      </div>
                      <h6 className="w-full">
                        <Link href="menu">Tidak bau prengus</Link>
                      </h6>
                      <div className="text">
                        Proses pemerahan yang dijaga ketat oleh SOP demi menjaga higenitas, kualitas dan kebersihan kandang serta ternak yang menghasilkan produk berkualitas dengan bau yang lebih soft dibandingkan susu kambing lainnya 
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Recipe Section */}
    </>
  );
}
