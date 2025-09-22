import React from "react";

function Navbar() {
  return (
    <div>
      <div id="main">
        {/* navbar */}
        <div id="nav">
          <h1>FJ</h1>
          <img src="../menu.png" alt="" />
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>Gallery</li>
            <li>About us</li>
            <li className="btn1">Contact</li>
            
            
          </ul>
          
        </div>
        {/* navbar end */}
      </div>
    </div>
  );
}

export default Navbar;
