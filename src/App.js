import { useState } from "react";
import UploadBox from "./components/UploadBox";
import QueryInput from "./components/QueryInput";
import InsightCard from "./components/InsightCard";

import { detectIntent } from "./utils/intentRouter";
import { extractEntities } from "./utils/entityExtractor";
import { explainApplicant } from "./utils/dataEngine";
import { generateExplanation } from "./utils/responseGenerator";

function App() {
  const [data, setData] = useState([]);
  const [answer, setAnswer] = useState("");

  const handleAsk = (question) => {
    const intent = detectIntent(question);
    const entities = extractEntities(question);

    if (intent === "EXPLAIN") {
      const result = explainApplicant(data, entities.applicantId);

      if (!result) {
        setAnswer("Applicant not found");
        return;
      }

      const text = generateExplanation(result);
      setAnswer(text);
    } else {
      setAnswer("Ask a why question");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Credit Risk Q&A</h1>

      <UploadBox setData={setData} />

      <QueryInput onAsk={handleAsk} />

      <InsightCard answer={answer} />
    </div>
  );
}

export default App;
