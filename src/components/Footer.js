import React from "react";

function Footer({ mode }) {
  return (
    <footer
      className={`text-center py-3 mt-5 ${
        mode === "dark" ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      <p className="mb-0">
        © {new Date().getFullYear()} My Dynamic React Website. All Rights Reserved.
      </p>
      <small>Made with ❤️ using React & Bootstrap</small>
    </footer>
  );
}

export default Footer;
