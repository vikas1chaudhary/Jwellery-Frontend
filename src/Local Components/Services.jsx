import React from "react";

function Services() {
  return (
    <div>
      <div id="services">
        <h2>Our Services</h2>
        <div id="services-main">
          <img src="../services1.png" alt="" />
          <div id="services-right">
            <h2>Custom Jewelry</h2>
            <p>
              Our team specializes in designing and crafting complex <br />{" "}
              custom jewelry in gold or platinum. Our 3D designers can <br />{" "}
              work with even the most complex ideas and create a digital <br />{" "}
              model for you to approve before committing to production.{" "}
              <div id="s-button">
                <button>Read more</button>
              </div>
            </p>
          </div>
        </div>

        <div id="services-main2">
          <img src="../services2.jpg" alt="" />
          <div id="services-left2">
            <h2>Engagement Ring</h2>
            <p>
              Our team of 3d modelers and jewelers can create literally any{" "}
              <br /> ring you can imagine, including complex designs. We're
              opening <br /> up our services to private clients, so you can get
              a beautiful, <br /> designer quality engagement ring at an
              affordable price.{" "}
              <div id="s-button2">
                <button>Read more</button>
              </div>
            </p>
          </div>
        </div>

        <div id="services-main3">
          <img src="../services3.png" alt="" />
          <div id="services-right3">
            <h2>Jewelry Manufacturing</h2>
            <p>
              We work with you to make sure your jewelry is produced <br />{" "}
              exactly as your specify and with impeccable standards. We <br />{" "}
              can manufacture a unique collection for your store, or even <br />{" "}
              work with custom orders for your customers.{" "}
              <div id="s-button3">
                <button>Read more</button>
              </div>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
