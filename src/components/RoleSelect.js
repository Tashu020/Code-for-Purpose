export default function RoleSelect({ setRole }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050816",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: "56px",
            marginBottom: "12px",
          }}
        >
          ClearCredit
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "20px",
            marginBottom: "50px",
          }}
        >
          Explainable loan decision intelligence for officers and customers
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "28px",
          }}
        >
          <div
            onClick={() => setRole("customer")}
            style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              borderRadius: "24px",
              padding: "42px",
              cursor: "pointer",
              textAlign: "left",
              transition: "0.2s",
            }}
          >
            <div style={{ fontSize: "54px", marginBottom: "20px" }}>👤</div>

            <h2
              style={{
                color: "white",
                fontSize: "30px",
                marginBottom: "14px",
              }}
            >
              Customer
            </h2>

            <p
              style={{
                color: "#94a3b8",
                lineHeight: "1.8",
                fontSize: "16px",
              }}
            >
              Understand why your loan was approved or rejected, see your risk
              score, and learn what changes could improve your approval chances.
            </p>
          </div>

          <div
            onClick={() => setRole("officer")}
            style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              borderRadius: "24px",
              padding: "42px",
              cursor: "pointer",
              textAlign: "left",
              transition: "0.2s",
            }}
          >
            <div style={{ fontSize: "54px", marginBottom: "20px" }}>🏦</div>

            <h2
              style={{
                color: "white",
                fontSize: "30px",
                marginBottom: "14px",
              }}
            >
              Credit Officer
            </h2>

            <p
              style={{
                color: "#94a3b8",
                lineHeight: "1.8",
                fontSize: "16px",
              }}
            >
              Analyse loan portfolios, detect anomalies, explore rejection
              trends and ask questions about your data using AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}