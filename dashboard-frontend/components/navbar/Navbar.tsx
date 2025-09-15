import React from "react";
import NavbarBig from "./NavbarBig";
import NavbarSmall from "./NavbarSmall";

const Navbar = () => {
  return (
    <>
      <div className="hidden min-[1250px]:block shadow-sm">
        <NavbarBig />
      </div>
      {/* <div className="block min-[1250px]:hidden shadow-sm">
        <NavbarSmall navLinks={smallNavLinks} />
      </div> */}
    </>
  );
};

export default Navbar;
