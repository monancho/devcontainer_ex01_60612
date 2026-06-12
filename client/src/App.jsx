import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("API 요청 중...");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("API 연결 실패"));
  }, []);

  return (
    <main style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>Express + React Dev Container</h1>
      <p>API 응답: {message}</p>
    </main>
  );
}

export default App;