import React from "react";

export default function ButtonGroup() {
    const btnStyle = {
        padding: "8px 16px",
        border: "none",
        cursor: "pointer",
        fontSize: "14px",
        borderRadius: "4px",
        margin: "4px",
        color: "white",
    };

    return (
        <div style={{ background: "#2b2b2b", padding: "10px" }}>
            <button style={{ ...btnStyle, backgroundColor: "#007bff" }}>Primary</button>
            <button style={{ ...btnStyle, backgroundColor: "#6c757d" }}>Secondary</button>
            <button style={{ ...btnStyle, backgroundColor: "#28a745" }}>Success</button>
            <button style={{ ...btnStyle, backgroundColor: "#ffc107", color: "black" }}>Warning</button>
            <button style={{ ...btnStyle, backgroundColor: "#dc3545" }}>Danger</button>
            <button style={{ ...btnStyle, backgroundColor: "#17a2b8" }}>Info</button>
            <button style={{ ...btnStyle, backgroundColor: "#f8f9fa", color: "black", border: "1px solid #ccc" }}>Light</button>
            <button style={{ ...btnStyle, backgroundColor: "#343a40" }}>Dark</button>
            <button style={{ ...btnStyle, background: "none", color: "#007bff", textDecoration: "underline" }}>Link</button>
        </div>
    );
}
