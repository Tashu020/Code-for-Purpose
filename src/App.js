import { useState } from "react";
import RoleSelect from "./components/RoleSelect";
import OfficerView from "./components/OfficerView";
import CustomerView from "./components/CustomerView";

export default function App() {
  const [role, setRole] = useState(null);

  if (!role) {
    return <RoleSelect setRole={setRole} />;
  }

  return (
    <div>
      <button
        onClick={() => setRole(null)}
        style={{
          position: "fixed",
          top: "20px",
          left: "20px",
          padding: "10px 18px",
          borderRadius: "10px",
          border: "none",
          background: "#1e40af",
          color: "white",
          cursor: "pointer",
          fontWeight: "600",
          zIndex: 1000,
        }}
      >
        ← Back
      </button>

      {role === "officer" ? <OfficerView /> : <CustomerView />}
    </div>
  );
}