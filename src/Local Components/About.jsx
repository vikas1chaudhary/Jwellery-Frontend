import React from "react";

function About() {
  return (
    <div>
      <div id="about">
        <h2>About us</h2>
        <div id="about-content">
          <div id="about-img"></div>
          <div id="about-text">
            <p>
              At NaamNYC, we work with high-end designers (both <br /> new and
              established), retail stores, and also private <br /> clients
              looking for that perfect custom piece or <br /> engagement ring.
            </p>
            <p>
              Our studio combines over 20 years of experience <br /> with a
              modern focus on 3d printing technology. <br /> While we specialize
              in custom design and digital <br /> modeling, we're also a
              respected high-end jewelry <br /> manufacturer.
            </p>
            <p>
              Our expert team of jewelers and designers will take <br /> your
              custom design idea all the way from concept to <br /> reality.{" "}
            </p>
            <div id="about-text-icons">
              <div id="aboitimg1">
                {" "}
                <img src="../twitter.png" alt="" />{" "}
              </div>
              <div id="aboutimg2">
                {" "}
                <img src="../facebook.png" alt="" />{" "}
              </div>
              <div id="aboutimg3">
                {" "}
                <img src="../instagram.png" alt="" />{" "}
              </div>
            </div>
          </div>
        </div>
        <div id="about-button">
          <button>Read more</button>
        </div>
      </div>
    </div>
  );
}

export default About;
