import React from "react";

function About() {
  return (
    <>
      <div>
        <div class="container mt-5" id="about_html">
          <div class="about">
            <h2 class="text-center">About us</h2>
            <p class="text-center">
              At Texura, we celebrate the rich heritage of Khadi, an age-old
              fabric that embodies India’s freedom, craftsmanship, and cultural
              legacy. Our mission is to blend tradition with contemporary style
              by offering a wide range of Khadi apparel that is not only
              sustainable but also versatile and elegant. Each piece of our
              Khadi collection tells a story of handwoven excellence, crafted
              with care by skilled artisans who have passed down their expertise
              through generations.
            </p>
          </div>
          <div class="row mt-5 khadi">
            <div class="col-12 col-md-6">
              <h5 class="text-center">Why Khadi?</h5>
              <p class="text-center">
                Khadi is not just a fabric; it’s a movement. It represents a
                connection to nature, sustainability, and the spirit of freedom.
                Hand-spun and handwoven, Khadi is made from natural fibers like
                cotton, silk, and wool. It is breathable, comfortable, and
                perfect for all seasons, offering both style and substance. By
                choosing Khadi, you contribute to a sustainable fashion
                revolution and support the livelihoods of artisans across India.
              </p>
            </div>
            <div class="col-12 col-md-6 text-center">
              <img src="src/assets/why_khadi.png" class="khadi_image" />
            </div>
          </div>
          <div class="row mt-5 khadi01">
            <div class="col-12 col-md-6 text-center">
              <img src="src/assets/our_fabrics.png" class="khadi_image" />
            </div>
            <div class="col-12 col-md-6">
              <h5 class="text-center">Our Fabrics</h5>
              <p class="text-center">
                At Texura we offer premium Khadi fabrics that blend tradition
                with modern style. Our collection includes: Cotton Khadi: Soft,
                breathable, and perfect for everyday wear. Silk Khadi: Elegant
                and luxurious, ideal for special occasions. Linen Khadi:
                Lightweight and breathable, great for warmer climates. Wool
                Khadi: Warm and comfortable, perfect for colder seasons.
              </p>
            </div>
          </div>
          <div class="row mt-5 khadi">
            <div class="col-12 col-md-6">
              <h5 class="text-center">Our Commitment</h5>
              <p class="text-center">
                At Texura, we are dedicated to promoting Khadi not just as a
                fabric but as a lifestyle. We work closely with skilled
                artisans, ensuring fair trade practices and preserving the rich
                legacy of Khadi. Our goal is to offer you authentic,
                high-quality Khadi products that reflect the values of
                sustainability, craftsmanship, and timeless style. Join us in
                celebrating the spirit of Khadi and wear a fabric that speaks of
                tradition, pride, and purpose.
              </p>
            </div>
            <div class="col-12 col-md-6 text-center">
              <img src="src/assets/commitment.png" class="khadi_image" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
