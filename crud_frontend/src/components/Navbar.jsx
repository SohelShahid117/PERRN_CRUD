import React from "react";

const Navbar = () => {
  return (
    <div className="navbar bg-white shadow-sm">
      <div className="navbar-start ">
        <button className="btn btn-ghost text-4xl text-gray-600 hover:bg-transparent border-none shadow-none">
          Contractors
        </button>
      </div>
      <div className="navbar-center hidden lg:flex">
        {/* <svg
          class="MuiSvgIcon-root MuiSvgIcon-colorPrimary MuiSvgIcon-fontSizeMedium css-nhr4da"
          focusable="false"
          aria-hidden="true"
          viewBox="0 0 24 24"
          data-testid="SearchTwoToneIcon"
        >
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
        </svg> */}
        <input
          type="text"
          placeholder="Search"
          className="input bg-transparent focus:outline-none focus:border-blue-700 border-2  w-72"
        />
      </div>
      <div className="navbar-end">
        <a className="btn bg-blue-500 text-white text-2xl hover:bg-blue-800">
          {" "}
          + Contractor
        </a>
      </div>
    </div>
  );
};

export default Navbar;
