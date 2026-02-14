import styles from '../../CSS/TestResult.module.css';
import { useLocation, useNavigate } from 'react-router-dom';

export default function TestResult() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state || !state.questions || !state.answers) {
    return (
      <div className={styles.container}>
        <h2>No result data available.</h2>
        <button onClick={() => navigate('/dashboard')} className={styles.backBtn}>Back to Dashboard</button>
      </div>
    );
  }

  const { questions, answers } = state;

  let correctCount = 0;
  let incorrectCount = 0;

  questions.forEach((q, idx) => {
    if (answers[idx] === null) return;
    if (q.correctOption === answers[idx]) correctCount++;
    else incorrectCount++;
  });

  const unattemptedCount = questions.length - (correctCount + incorrectCount);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>📊 Test Results</h2>
      <div className={styles.summary}>
        <p>✅ Correct: {correctCount}</p>
        <p>❌ Incorrect: {incorrectCount}</p>
        <p>🕳️ Unanswered: {unattemptedCount}</p>
        <p>Total: {questions.length}</p>
      </div>

      <div className={styles.breakdown}>
        {questions.map((q, idx) => {
          const userAns = answers[idx];
          const isCorrect = userAns === q.correctOption;
          let resultStyle = styles.unanswered;

          if (userAns !== null) {
            resultStyle = isCorrect ? styles.correct : styles.incorrect;
          }

          return (
            <div key={idx} className={`${styles.questionBox} ${resultStyle}`}>
              <p><strong>Q{idx + 1}:</strong> {q.question}</p>
              <p><strong>Your Answer:</strong> {userAns !== null ? q.options[userAns] : "Not Answered"}</p>
              <p><strong>Correct Answer:</strong> {q.options[q.correctOption]}</p>
            </div>
          );
        })}
      </div>

      <button onClick={() => navigate('/dashboard')} className={styles.backBtn}>🏠 Go to Dashboard</button>
    </div>
  );
}
