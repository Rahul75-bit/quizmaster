import React, { useEffect, useMemo, useState, useRef } from "react";
import questionsData from "../data/questions";
import QuestionCard from "./QuestionCard";
import ResultScreen from "./ResultScreen";
import ProgressBar from "./ProgressBar";

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizApp({
  questions = questionsData,
  timePerQuestion = 20,
  enableImmediateFeedback = true,
  showExplanation = true,
}) {
  const shuffledQuestions = useMemo(() => shuffleArray(questions), [questions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  const [shuffledOptionsByQuestion] = useState(() => {
    const map = {};
    for (const q of shuffledQuestions) {
      map[q.id] = shuffleArray(q.options.map((opt, i) => ({ opt, i })));
    }
    return map;
  });

  const [timeLeft, setTimeLeft] = useState(timePerQuestion);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timePerQuestion <= 0 || finished) return;
    setTimeLeft(timePerQuestion);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleNoAnswer();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [index, timePerQuestion, finished]);

  function handleNoAnswer() {
    const q = shuffledQuestions[index];
    setAnswers((prev) => ({
      ...prev,
      [q.id]: { selected: null, correct: false },
    }));
    nextQuestion();
  }

  function handleSelect(optionObj) {
    const q = shuffledQuestions[index];
    const selectedIndex = optionObj.i;
    const correct = selectedIndex === q.answer;

    setAnswers((prev) => ({
      ...prev,
      [q.id]: { selected: selectedIndex, correct },
    }));
    if (correct) setScore((s) => s + 1);
  }

  function nextQuestion() {
    if (index + 1 >= shuffledQuestions.length) setFinished(true);
    else setIndex((i) => i + 1);
  }

  function prevQuestion() {
    if (index > 0) setIndex((i) => i - 1);
  }

  function restart() {
    window.location.reload();
  }

  const currentQuestion = shuffledQuestions[index];
  const userAnswer = answers[currentQuestion?.id];

  return (
    <div className="min-h-screen bg-gradient-to-br  from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 md:p-10">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold">Quiz App</h1>
          <div className="text-sm text-slate-600">
            Question {index + 1} / {shuffledQuestions.length}
          </div>
        </header>

        {!finished ? (
          <main>
            <ProgressBar current={index} total={shuffledQuestions.length} />
            <QuestionCard
              question={currentQuestion}
              shuffledOptions={shuffledOptionsByQuestion[currentQuestion.id]}
              userAnswer={userAnswer}
              timeLeft={timeLeft}
              onSelect={handleSelect}
              showExplanation={showExplanation}
            />
          
            <div className="mt-6 flex items-center justify-between">
              <button
                className="px-4 py-2 rounded-lg border bg-blue-600  text-white  hover:bg-blue-700"
                onClick={prevQuestion}
                disabled={index === 0}
              >
                Previous
              </button>

              <button
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300"
                onClick={nextQuestion}
                disabled={!answers[currentQuestion?.id]} // disables until user selects an answer
              >
                {index + 1 === shuffledQuestions.length ? "Finish" : "Next"}
              </button>
            </div>
          </main>
        ) : (
          <ResultScreen
            score={score}
            total={shuffledQuestions.length}
            questions={shuffledQuestions}
            answers={answers}
            onRestart={restart}
          />
        )}

        <footer className="mt-6 text-xs text-slate-500 text-center">
          Built with ❤️ React — Tailwind CSS
        </footer>
      </div>
    </div>
  );
}
