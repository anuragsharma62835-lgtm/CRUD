import React from "react";

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#333",
        color: "white",
        padding: "20px 10px",
        textAlign: "center",
        marginTop: "40px"
      }}
    >
      <p
        style={{
          margin: "0 0 10px 0",
          fontSize: "14px"
        }}
      >
        © {new Date().getFullYear()} MyApp. All rights reserved.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px"
        }}
      >
        <a
          href="#"
          style={{
            color: "#ddd",
            textDecoration: "none",
            fontSize: "14px"
          }}
        >
          Privacy Policy
        </a>

        <a
          href="#"
          style={{
            color: "#ddd",
            textDecoration: "none",
            fontSize: "14px"
          }}
        >
          Terms
        </a>

        <a
          href="#"
          style={{
            color: "#ddd",
            textDecoration: "none",
            fontSize: "14px"
          }}
        >
          Contact
        </a>
      </div>
    </footer>
  );
}

export default Footer;
