// Test.jsx
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../CSS/Test.module.css";
import Footer from "../components/Footer"

const DEFAULT_DURATION_PER_QUESTION = 60;
const MAX_QUESTIONS = 100;

export default function Test() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [questionLimit, setQuestionLimit] = useState(20);
  const [isConfigured, setIsConfigured] = useState(false);
  const [limitType, setLimitType] = useState("20");

  const timerRef = useRef(null);
  const answersRef = useRef([]);
  const questionsRef = useRef([]);
  const hasSubmittedRef = useRef(false);

  const subjectList = [
    "Computer Science", "Information Technology", "Mechanical Engineering",
    "Electrical Engineering", "Civil Engineering", "Electronics & Communication",
    "Aptitude", "Logical Reasoning", "Quantitative Aptitude",
    "General Knowledge", "English", "Hardware"
  ];

  useEffect(() => {
    if (isConfigured && subject && questionLimit) fetchQuestions(subject, questionLimit);
    return () => clearInterval(timerRef.current);
  }, [isConfigured]);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    questionsRef.current = questions;
  }, [questions]);

  const fetchQuestions = async (subj, limit) => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    try {
      const res = await fetch(
        `http://localhost:5000/api/questions?subject=${encodeURIComponent(subj)}&limit=${limit}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!res.ok) throw new Error("Failed to fetch questions");
      const data = await res.json();

      setQuestions(data.questions);
      setAnswers(Array(data.questions.length).fill(null));
      setCurrentIndex(0);
      setTimeLeft(data.questions.length * DEFAULT_DURATION_PER_QUESTION);
      hasSubmittedRef.current = false;

      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            submitTest();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } catch {
      alert("Error loading questions");
      navigate("/dashboard");
    }
  };

  const handleAnswer = (optionIdx) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[currentIndex] = updated[currentIndex] === optionIdx ? null : optionIdx;
      return updated;
    });
  };

  const submitTest = async () => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    clearInterval(timerRef.current);

    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    try {
      const res = await fetch("http://localhost:5000/api/tests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject,
          answers: answersRef.current,
          questionIds: questionsRef.current.map((q) => q._id),
          date: new Date(),
        }),
      });

      if (!res.ok) throw new Error("Failed to submit test");

      const result = await res.json();
      const total = questionsRef.current.length;
      const correct = result.correctCount ?? 0;
      const percentage = Math.round((correct / total) * 100);

      alert(`✅ Test submitted successfully!\nScore: ${percentage}%`);

      navigate("/result", {
        state: {
          questions: questionsRef.current,
          answers: answersRef.current,
          percentage,
          correct,
          total,
        },
      });
    } catch (err) {
      alert("❌ Auto-submit failed: " + err.message);
    }
  };

  const quitTest = () => {
    if (window.confirm("Are you sure you want to quit? Progress will be lost.")) {
      clearInterval(timerRef.current);
      navigate("/dashboard");
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  if (!isConfigured) {
    return (
      <div className={styles.selectorPage}>
        <h2>Select Subject & Number of Questions</h2>
        <div className={styles.subjectGrid}>
          {subjectList.map((subj) => (
            <button
              key={subj}
              onClick={() => setSubject(subj)}
              className={`${styles.subjectItem} ${subject === subj ? styles.selectedSubject : ""}`}
            >
              {subj}
            </button>
          ))}
        </div>

        <div className={styles.limitButtons}>
          {["20", "50", "100", "Custom"].map((label) => (
            <button
              key={label}
              onClick={() => {
                setLimitType(label);
                setQuestionLimit(label === "Custom" ? 1 : parseInt(label));
              }}
              className={`${styles.limitBtn} ${limitType === label ? styles.selectedLimit : ""}`}

            >
              {label}
            </button>
          ))}
        </div>

        {limitType === "Custom" && (
          <input
            type="number"
            className={styles.customInput}
            value={questionLimit}
            min={1}
            max={MAX_QUESTIONS}
            onChange={(e) => setQuestionLimit(Math.min(+e.target.value, MAX_QUESTIONS))}
          />
        )}

        <button
          className={styles.startTest}
          onClick={() => {
            if (!subject) return alert("Please select a subject first.");
            if (questionLimit < 1 || questionLimit > MAX_QUESTIONS)
              return alert("Enter a valid question count between 1 and 100.");
            setIsConfigured(true);
          }}
        >
          Start Test
        </button>
      </div>
    );
  }

  if (!questions.length) {
    return <p className="p-6 text-center">Loading questions...</p>;
  }

  const currQ = questions[currentIndex];

  return (
    <>
      <div className={styles.trackerScroll}>
        <div className={styles.tracker}>
          {questions.map((_, index) => {
            let boxClass = styles.trackerBox;
            if (index === currentIndex) boxClass += ` ${styles.currentBox}`;
            else if (answers[index] !== null) boxClass += ` ${styles.answeredBox}`;
            return (
              <span
                key={index}
                className={boxClass}
                title={`Question ${index + 1}`}
                onClick={() => setCurrentIndex(index)}
              >
                {index + 1}
              </span>
            );
          })}
        </div>
      </div>

      <div className={styles.page}>
        <div className={styles.header}>
          <div>
            <h2>Question {currentIndex + 1} of {questions.length}</h2>
            <p className={styles.attempts}>
              Attempted: {answers.filter((a) => a !== null).length} / {questions.length}
            </p>
          </div>
          <div className={styles.timer}>Time Left: {formatTime(timeLeft)}</div>
        </div>

        <div className={styles.questionBox}>
          <p className={styles.questionText}>{currQ.question}</p>
          {currQ.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className={`${styles.option} ${answers[currentIndex] === idx ? styles.selected : ""}`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className={styles.controls}>
          <button
            onClick={() => setCurrentIndex((i) => i - 1)}
            disabled={currentIndex === 0}
            className={`${styles.button} ${styles.buttonSecondary}`}
          >
            Previous
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              onClick={() => setCurrentIndex((i) => i + 1)}
              className={`${styles.button} ${styles.buttonPrimary}`}
            >
              Next
            </button>
          ) : (
            <button
              onClick={submitTest}
              disabled={answers[currentIndex] === null}
              className={`${styles.button} ${styles.buttonPrimary}`}
            >
              Submit Test
            </button>
          )}

          <button
            onClick={quitTest}
            className={`${styles.button} ${styles.buttonSecondary}`}
          >
            Quit Test
          </button>
        </div>
      <Footer />
      </div>
    </>
  );
}
