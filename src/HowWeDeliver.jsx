import React from "react";

function HowWeDeliver() {
  return (
    <>
      <div>
        <div class=" mt-5 text-center deliver">
          <h2 class="text-center pt-5">How We Deliver</h2>
          <div class="">
            <div class="row justify-content-center mt-5 position-relative arrow">
              <img
                src="src/assets/arrow1.png"
                class="position-absolute arrow1"
              />
              <img
                src="src/assets/arrow2.png"
                class="position-absolute arrow2"
              />

              <div class="col-4 align-content-center text-end">
                <img src="src/assets/harvesting.png" class="image" />
              </div>
              <div class="col-8 align-content-center rectangle">
                <div class="fabric">
                  <h5>Fabric Harvesting</h5>
                  <p>
                    Raw cotton is harvested and cleaned to remove seeds and
                    impurities, keeping the fibers intact.
                  </p>
                </div>
              </div>
            </div>
            <div class="row justify-content-center  mt-5 position-relative weaving_arrow">
              <img
                src="src/assets/arrow1.png"
                class="position-absolute arrow3"
              />
              <img
                src="src/assets/arrow2.png"
                class="position-absolute arrow4"
              />
              <div class="col-4 col-md-7 text-end align-content-center">
                <img src="src/assets/spinning.png" class="image" />
              </div>
              <div class="col-8 col-md-5 align-content-center rectangle">
                <div class="fabric">
                  <h5>Hand Spinning</h5>
                  <p>
                    Cotton is hand-spun into fine yarn using a traditional
                    Charkha, highlighting Khadi's craftsmanship
                  </p>
                </div>
              </div>
            </div>
            <div class="row justify-content-center  mt-5 position-relative arrow tailoring">
              <img
                src="src/assets/arrow1.png"
                class="position-absolute arrow5"
              />
              <img
                src="src/assets/arrow2.png"
                class="position-absolute arrow6"
              />
              <div class="col-4 align-content-center text-end">
                <img src="src/assets/weaving.png" class="image" />
              </div>
              <div class="col-8 align-content-center rectangle ">
                <div class="fabric">
                  <h5>Hand Weaving</h5>
                  <p>
                    Yarn is handwoven on a loom, creating soft, durable,
                    eco-friendly fabric.
                  </p>
                </div>
              </div>
            </div>
            <div class="row justify-content-center  mt-5 weaving_arrow">
              <div class="col-4 col-md-7 text-end align-content-center">
                <img src="src/assets/dyeing.png" class="image" />
              </div>
              <div class="col-8 col-md-5 align-content-center rectangle">
                <div class="fabric">
                  <h5>Natural Dyeing</h5>
                  <p>
                    Fabric is dyed with natural dyes, adding vibrant and
                    eco-friendly colors.
                  </p>
                </div>
              </div>
            </div>
            <div class="row justify-content-center  mt-5 get">
              <div class="col-4 align-content-center text-end">
                <img src="src/assets/tailoring.png" class="image" />
              </div>
              <div class="col-8 align-content-center ">
                <div class="fabric">
                  <h5>Tailoring</h5>
                  <p>
                    Dyed fabric is tailored into garments, preserving Khadi's
                    heritage and craftsmanship.
                  </p>
                </div>
              </div>
            </div>
            <div class="row justify-content-center  mt-5 weaving_arrow">
              <div class="col-4 col-md-7 text-end align-content-center">
                <img src="src/assets/inspection.png" class="image" />
              </div>
              <div class="col-8 col-md-5 align-content-center rectangle">
                <div class="fabric">
                  <h5>Final Inspection</h5>
                  <p>
                    Garments are quality-checked to meet handmade standards and
                    ensure they are defect-free.
                  </p>
                </div>
              </div>
            </div>
            <div class="row justify-content-center  mt-5 pb-5 get">
              <div class="col-4 align-content-center text-end">
                <img src="src/assets/deliver.png" class="image" />
              </div>
              <div class="col-8 align-content-center rectangle">
                <div class="fabric">
                  <h5>Deliver</h5>
                  <p>
                    Garments are packaged with care and delivered promptly,
                    ensuring quality and satisfaction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HowWeDeliver;
