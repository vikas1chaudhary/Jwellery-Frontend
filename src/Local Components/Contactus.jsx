import React from "react";

function Contactus() {
  return (
    <>
      <h1 id="cont-heading">Contact us</h1>
      <div id="contact">
        <img src="src/assets/map.png" alt="" />
        <div id="contact-content">
          <h2>Address</h2>
          <p>62 W. 47th Street, Suite #608, New York, NY 10036</p>

          <h2>Email</h2>
          <p>hello@finejewelry.com</p>

          <h2>Phone</h2>
          <p>+12-345-6789</p>

          <h2>Social Media</h2>
        </div>
      </div>
      <button id="cont-btn">Back to Home</button>
    </>
  );
}

export default Contactus;
