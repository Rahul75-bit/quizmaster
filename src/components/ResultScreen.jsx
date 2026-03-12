
import React from "react";

export default function ResultScreen({ score, total, questions, answers, onRestart }) {

  function handlePrint() {
    window.print();
  }

  const percentage = Math.round((score / total) * 100);

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Quiz Result</h2>

      <p className="text-xl mb-2">
        Score: <span className="font-semibold">{score}</span> / {total}
      </p>

      <p className="text-lg mb-6">
        Percentage: <span className="font-semibold">{percentage}%</span>
      </p>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={onRestart}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Restart Quiz
        </button>

        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Print Result
        </button>
      </div>

      {/* Answer Review */}
      <div className="text-left">
        <h3 className="text-xl font-semibold mb-4">Answer Review</h3>

        {questions.map((q, i) => {
          const user = answers[q.id];

          return (
            <div key={q.id} className="mb-4 p-4 border rounded-lg">
              <p className="font-medium">
                {i + 1}. {q.question}
              </p>

              <p className="text-sm mt-2">
                Your Answer:{" "}
                <span className={user?.correct ? "text-green-600" : "text-red-600"}>
                  {user?.selected !== null ? q.options[user.selected] : "No Answer"}
                </span>
              </p>

              {!user?.correct && (
                <p className="text-sm text-green-600">
                  Correct Answer: {q.options[q.answer]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
