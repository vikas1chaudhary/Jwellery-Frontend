import React from "react";

function Footer() {
  return (
    <div>
      <div id="footer">
        <div id="footer-left">
          <h2>Naam</h2>
          <p>
            At NaamNYC, we work with high-end designers <br /> (both new and
            established), retail stores, and <br /> also private clients looking
            for that perfect <br /> custom piece or engagement ring.
          </p>
        </div>
        <div id="footer-mid">
          <h2>About us</h2>
          <div id="footerbtn1">
            <button>Services</button>
          </div>
          <div id="footerbtn2">
            <button>Gallery</button>
          </div>
          <div id="footerbtn3">
            <button>About us</button>
          </div>
        </div>
        <div id="footer-right">
          <h2>Support</h2>
          <div id="footer-right-mail">
            <img src="../Message.png" alt="" />
            <p>hello@naamnyc.com</p>
          </div>
          <div id="footer-right-phone">
            <img src="../Phone.png" alt="" />
            <p>+12-345-6789</p>
          </div>
          <div id="footer-right-icons">
            <div id="footer-right-icon1">
              <img src="../twitter.png" alt="" />
            </div>
            <div id="footer-right-icon2">
              <img src="../facebook.png" alt="" />
            </div>
            <div id="footer-right-icon3">
              <img src="../instagram.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
