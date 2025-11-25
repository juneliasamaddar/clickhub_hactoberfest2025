import React from "react";

const JuneliaButton = () => {
  return (
    <button
      onClick={() => alert("Hello from Junelia! 🚀")}
      style={{
        padding: "14px 28px",
        borderRadius: "12px",
        fontWeight: "bold",
        fontSize: "18px",
        background: "linear-gradient(45deg, #ff00cc, #3333ff)",
        border: "none",
        color: "white",
        cursor: "pointer",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      Click Me ✨
    </button>
  );
};

export default JuneliaButton;
