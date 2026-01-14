import React from "react";
import { supabase } from "../supabaseClient";

type Section = "cocina" | "caja" | "platillos" | "historial";

interface NavBarProps {
  section: Section;
  setSection: (s: Section) => void;
}

export default function NavBar({ section, setSection }: NavBarProps) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const linkStyle = (active: boolean): React.CSSProperties => ({
    background: "transparent",
    border: "none",
    padding: "8px 10px",
    cursor: "pointer",
    fontSize: 15,
    fontWeight: 600,
    color: active ? "#1F2A44" : "#2F3A55",
    letterSpacing: 0.2,
    borderBottom: active ? "2px solid #1F2A44" : "2px solid transparent",
    transition: "all 160ms ease",
  });

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        background: "#FFFFFF",
        borderBottom: "1px solid rgba(0,0,0,0.12)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* BRAND */}
        <div
          style={{
            fontFamily:
              'Georgia, "Times New Roman", Times, serif',
            fontSize: 28,
            fontWeight: 500,
            color: "#46087b", // naranja tipo screenshot
            lineHeight: 1,
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          Restaurante Villa Duarte
        </div>

        {/* LINKS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          <button
            onClick={() => setSection("cocina")}
            style={linkStyle(section === "cocina")}
            onMouseEnter={(e) => {
              (e.currentTarget.style.color = "#0F1B33");
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                section === "cocina" ? "#1F2A44" : "#2F3A55";
            }}
          >
            Cocina
          </button>

          <button
            onClick={() => setSection("caja")}
            style={linkStyle(section === "caja")}
            onMouseEnter={(e) => {
              (e.currentTarget.style.color = "#0F1B33");
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                section === "caja" ? "#1F2A44" : "#2F3A55";
            }}
          >
            Caja
          </button>

          <button
            onClick={() => setSection("platillos")}
            style={linkStyle(section === "platillos")}
            onMouseEnter={(e) => {
              (e.currentTarget.style.color = "#0F1B33");
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                section === "platillos" ? "#1F2A44" : "#2F3A55";
            }}
          >
            Platillos
          </button>

          <button
            onClick={() => setSection("historial")}
            style={linkStyle(section === "historial")}
            onMouseEnter={(e) => {
              (e.currentTarget.style.color = "#0F1B33");
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                section === "historial" ? "#1F2A44" : "#2F3A55";
            }}
          >
            Historial
          </button>

          {/* Logout como link (o si quieres lo hacemos botón) */}
          <button
            onClick={handleLogout}
            style={{
              ...linkStyle(false),
              color: "#B42318",
              borderBottom: "2px solid transparent",
              paddingLeft: 14,
              marginLeft: 6,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#8A1A12";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#B42318";
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </nav>
  );
}
