import { useEffect, useState } from "react";
import axios from "axios";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const token = localStorage.getItem("token");

  // Fetch quiz questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/quiz/questions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setQuestions(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuestions();
  }, [token]);

  // Handle answer selection
  const handleAnswer = (qid, category) => {
    setAnswers((prev) => ({ ...prev, [qid]: category }));
  };

  // Submit quiz
  const handleSubmit = async () => {
    try {
      const payload = {
        answers: Object.keys(answers).map((qid) => ({
          questionId: qid,
          selectedOptionCategory: answers[qid],
        })),
      };

      const res = await axios.post(
        "http://localhost:5000/api/quiz/submit",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setResult(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (result) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-4 text-black">Your Quiz Result ✅</h2>
        <p className="text-lg text-black">
          Recommended Stream:{" "}
          <span className="font-semibold text-primary text-black">
            {result.recommendedStream}
          </span>
        </p>
        <div className="mt-4 text-black">
          <h3 className="font-bold text-black">Score Breakdown</h3>
          <ul className="list-disc ml-6 text-black">
            {Object.entries(result.scores).map(([key, value]) => (
              <li key={key}>
                {key}: {value}
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={() => setResult(null)}
          className="mt-4 px-4 py-2 bg-red text-white rounded text-black"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Aptitude Quiz</h2>
      {questions.length === 0 ? (
        <p>Loading questions...</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="space-y-6"
        >
          {questions.map((q) => (
            <div key={q._id} className="border p-4 rounded shadow-sm">
              <p className="font-semibold mb-2">{q.question}</p>
              <div className="space-y-2">
                {q.options.map((opt, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name={q._id}
                      value={opt.category}
                      checked={answers[q._id] === opt.category}
                      onChange={() => handleAnswer(q._id, opt.category)}
                    />
                    {opt.text}
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            type="submit"
            className="px-6 py-2 bg-primary text-black rounded shadow hover:bg-blue-700"
          >
            Submit Quiz
          </button>
        </form>
      )}
    </div>
  );
}
