import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Line } from "react-chartjs-2";
import Footer from "../components/Footer";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";
import styles from "../../CSS/Dashboard.module.css";
import Loader from "../components/Loader";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  zoomPlugin
);

const SUBJECTS = [
  "Computer Science",
  "Information Technology",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Civil Engineering",
  "Electronics & Communication",
  "Aptitude",
  "Logical Reasoning",
  "Quantitative Aptitude",
  "General Knowledge",
  "English",
  "Hardware",
];

const COLORS = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#6366f1",
  "#ec4899",
  "#14b8a6",
  "#8b5cf6",
  "#f97316",
  "#22c55e",
  "#eab308",
  "#06b6d4",
];

export default function Dashboard() {
  const [tests, setTests] = useState([]);
  const [username, setUsername] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeSubject, setActiveSubject] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUserAndTests() {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/login");

      try {
        const [userRes, testRes] = await Promise.all([
          fetch("http://localhost:5000/api/auth/user", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://localhost:5000/api/tests", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!userRes.ok || !testRes.ok) {
          localStorage.removeItem("token");
          return navigate("/login");
        }

        const userData = await userRes.json();
        const testData = await testRes.json();

        setUsername(userData.name || "User");
        setTests(testData.tests);
        setLoading(false);
      } catch (err) {
        console.error("Error loading dashboard:", err);
        localStorage.removeItem("token");
        navigate("/login");
      }
    }

    fetchUserAndTests();
  }, [navigate]);

  const sortedTests = [...tests].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  const filteredTests = activeSubject
    ? sortedTests.filter((t) => t.subject === activeSubject)
    : sortedTests;

  const allDates = [
    ...new Set(filteredTests.map((t) => new Date(t.date).toLocaleDateString())),
  ];

  const grouped = {};
  filteredTests.forEach((t) => {
    const date = new Date(t.date).toLocaleDateString();
    if (!grouped[t.subject]) grouped[t.subject] = [];
    grouped[t.subject].push({ date, score: t.score });
  });

  const chartData = {
    labels: allDates,
    datasets: activeSubject
      ? [
          {
            label: activeSubject,
            data: allDates.map((date) => {
              const entry = grouped[activeSubject]?.find(
                (e) => e.date === date
              );
              return entry ? entry.score : null;
            }),
            borderColor:
              COLORS[SUBJECTS.indexOf(activeSubject) % COLORS.length],
            backgroundColor: "transparent",
            tension: 0.4,
            spanGaps: true,
          },
        ]
      : [
          {
            label: "Overall Average",
            data: allDates.map((date) => {
              const scoresOnDate = filteredTests
                .filter((t) => new Date(t.date).toLocaleDateString() === date)
                .map((t) => t.score);
              if (scoresOnDate.length === 0) return null;
              const avg =
                scoresOnDate.reduce((a, b) => a + b, 0) / scoresOnDate.length;
              return avg;
            }),
            borderColor: "#ffffff",
            backgroundColor: "transparent",
            borderWidth: 2,
            tension: 0.3,
            spanGaps: true,
          },
        ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: activeSubject
          ? `${activeSubject} Progress`
          : "Overall Test Average",
        color: "white",
        font: { size: 18 },
      },
      zoom: {
        pan: { enabled: true, mode: "x" },
        zoom: {
          wheel: { enabled: true },
          pinch: { enabled: true },
          mode: "x",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "white" },
        grid: { color: "#333" },
      },
      y: {
        ticks: { color: "white" },
        grid: { color: "#333" },
        beginAtZero: true,
        max: 100,
      },
    },
  };

  const handleNameBlur = async () => {
    setEditing(false);
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch("http://localhost:5000/api/auth/update-name", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: username }),
      });

      if (!res.ok) throw new Error("Failed to update name");
    } catch (err) {
      alert("Failed to update name: " + err.message);
    }
  };

  const leftSubjects = SUBJECTS.slice(0, 6);
  const rightSubjects = SUBJECTS.slice(6);

  if (loading) return <Loader message="Loading your test results..." />;

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        {editing ? (
          <input
            className={styles.usernameInput}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onBlur={handleNameBlur}
            autoFocus
          />
        ) : (
          <h1
            className={styles.heading}
            onClick={() => setEditing(true)}
            title="Click to edit"
          >
            👋 Hey, {username}
          </h1>
        )}
        <button onClick={() => navigate("/test")} className={styles.button}>
          Take New Test
        </button>
      </div>

      <div className={styles.resetFilterRow}>
        <button
          onClick={() => setActiveSubject(null)}
          className={styles.resetButton}
        >
          Show Overall Average
        </button>
      </div>

      <div className={styles.subjectWrapper}>
        <div className={styles.subjectColumn}>
          {leftSubjects.map((s) => (
            <button
              key={s}
              className={`${styles.subjectButton} ${
                activeSubject === s ? styles.activeSubject : ""
              }`}
              onClick={() => setActiveSubject(s)}
              style={{ color: COLORS[SUBJECTS.indexOf(s)] }}
            >
              {s}
            </button>
          ))}
        </div>

        <div
          className={styles.scrollWrapper}
          style={{ overflowX: "auto", maxWidth: "100%" }}
        >
          <div
            className={styles.fixedChartWidth}
            style={{ minWidth: "800px", height: "400px" }}
          >
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className={styles.subjectColumn}>
          {rightSubjects.map((s) => (
            <button
              key={s}
              className={`${styles.subjectButton} ${
                activeSubject === s ? styles.activeSubject : ""
              }`}
              onClick={() => setActiveSubject(s)}
              style={{ color: COLORS[SUBJECTS.indexOf(s)] }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ✅ Reversed tests only for the table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Score (%)</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {[...filteredTests].reverse().map((t) => (
            <tr key={t._id}>
              <td>{t.subject}</td>
              <td>{t.score.toFixed(2)}</td>
              <td>{new Date(t.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Footer/>
    </div>
  );
}
