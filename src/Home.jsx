import React from "react";
import Header from "./Header";

function Home() {
  return (
    <>
      <div>
        <div class="fashion">
          <div class="rounded-5 ms-4">
            <div class="row inner_banner">
              <div class="col-12 col-md-4 align-content-center content">
                <h1>
                  <span class="span0">
                    <span class="span1">WELCOME </span> TO
                  </span>
                  <span class="span2">TEXURA....</span>
                </h1>
                <h3>Where Tradition Meets Modern Fashion</h3>
                <a type="button" class="btn btn-lg btn-dark" href="shop.html">
                  Shop Now
                </a>
              </div>

              <div class="col-12 col-md-8">
                <div class="position-relative home">
                  <img
                    src="src/assets/home.png"
                    class="position-absolute image1"
                    alt="Plant"
                  />
                  <img
                    src="src/assets/home.png"
                    class="position-absolute image2"
                    alt="Vector graphic 1"
                  />

                  <img
                    src="src/assets/home.png"
                    class="position-absolute image3"
                    alt="Vector graphic 2"
                  />
                  <img
                    src="src/assets/home.png"
                    class="position-absolute image4"
                    alt="Vector graphic 2"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
