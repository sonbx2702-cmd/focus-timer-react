import { useEffect, useState } from "react";

function FocusTimer() {
  // ===== STATE =====
  const [minutesInput, setMinutesInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(0); // giây
  const [isRunning, setIsRunning] = useState(false);

  // ===== BẮT ĐẦU =====
  const handleStart = () => {
    if (!minutesInput || minutesInput <= 0) return;

    setTimeLeft(minutesInput * 60);
    setIsRunning(true);
  };

  // ===== DỪNG =====
  const handleStop = () => {
    setIsRunning(false);
  };

  // ===== ĐẾM NGƯỢC =====
  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          setIsRunning(false);
          alert("Hết giờ làm việc rồi!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // CLEANUP
    return () => clearInterval(intervalId);
  }, [isRunning]);

  // ===== FORMAT MM:SS =====
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  const isDanger = timeLeft > 0 && timeLeft <= 10;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        width: "300px",
        borderRadius: "8px",
      }}
    >
      <h3>Focus Timer</h3>

      <input
        type="number"
        placeholder="Nhập số phút"
        value={minutesInput}
        onChange={(e) => setMinutesInput(e.target.value)}
        disabled={isRunning}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={handleStart} disabled={isRunning}>
          Bắt đầu
        </button>
        <button onClick={handleStop} style={{ marginLeft: "10px" }}>
          Dừng lại
        </button>
      </div>

      <h2
        style={{
          marginTop: "15px",
          color: isDanger ? "red" : "black",
        }}
      >
        {minutes}:{seconds}
      </h2>
    </div>
  );
}

export default FocusTimer;
