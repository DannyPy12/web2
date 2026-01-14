import { useState, useEffect } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabaseClient";

// 🧱 Screens
import Login from "./screens/Login";
import Cocina from "./screens/Cocina";
import Caja from "./screens/Caja";
import Platillos from "./screens/Platillos";
import Historial from "./screens/Historial"; // ✅ Para el historial de ventas

// 🧭 Navbar
import NavBar from "./components/NavBar";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [section, setSection] = useState<"cocina" | "caja" | "platillos" | "historial">("cocina");
  const [loading, setLoading] = useState(true);

  // ===============================
  // 🔐 Verificar sesión activa
  // ===============================
  useEffect(() => {
    const loadSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user || null);
      setLoading(false);
    };
    loadSession();

    // 🔁 Escuchar cambios de sesión (login / logout)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        localStorage.setItem("session", JSON.stringify(session));
      } else {
        localStorage.removeItem("session");
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // ===============================
  // 🕓 Loading y Login
  // ===============================
  if (loading)
    return (
      <p
        style={{
          textAlign: "center",
          marginTop: 100,
          fontSize: 20,
          color: "#555",
        }}
      >
        Cargando...
      </p>
    );

  if (!user) return <Login onLogin={setUser} />;

  // ===============================
  // 🖼️ App principal
  // ===============================
  return (
    <div
      style={{
        backgroundColor: "#f5f6fa",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto", // ✅ Scroll global
      }}
    >
      <NavBar section={section} setSection={setSection} />

   <main
  style={{
    flex: 1,
    padding: 0,              // ✅ quita padding que lo hace “contenedor”
    margin: 0,               // ✅ full
    width: "100%",           // ✅ full width
    maxWidth: "none",        // ✅ quita límite
    alignSelf: "stretch",    // ✅ no centrar
    overflowY: "auto",
    animation: "fadeIn 0.3s ease",
  }}
>
  {section === "cocina" && <Cocina />}
  {section === "caja" && <Caja />}
  {section === "platillos" && <Platillos />}
  {section === "historial" && <Historial />}
</main>


      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}
