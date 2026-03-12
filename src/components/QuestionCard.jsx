import React from "react";

export default function QuestionCard({
  question,
  shuffledOptions,
  userAnswer,
  timeLeft,
  onSelect,
  showExplanation,
}) {
  return (
    <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-lg md:text-xl font-semibold">{question.question}</h2>
        {timeLeft !== undefined && <div className="text-sm text-slate-600">⏱ {timeLeft}s</div>}
      </div>

      <div className="grid gap-3 md:gap-4">
        {shuffledOptions.map((optionObj) => {
          const isSelected = userAnswer?.selected === optionObj.i;
          const hasAnswered = userAnswer !== undefined;
          const isCorrectOption = optionObj.i === question.answer;

          let classes =
            "cursor-pointer border rounded-lg p-3 text-left transition-transform transform hover:scale-[1.01]";
          if (hasAnswered) {
            if (isCorrectOption) classes += " border-green-300 bg-green-50";
            else if (isSelected && !isCorrectOption)
              classes += " border-red-300 bg-red-50";
            else classes += " border-slate-100";
          } else {
            classes += " border-slate-100 hover:bg-slate-50";
          }

          return (
            <button
              key={optionObj.i}
              className={classes}
              onClick={() => {
                if (hasAnswered) return;
                onSelect(optionObj);
              }}
              disabled={hasAnswered}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 flex items-center justify-center rounded-full border">
                  {String.fromCharCode(65 + optionObj.i)}
                </div>
                <div className="flex-1">{optionObj.opt}</div>
                {hasAnswered && isCorrectOption && (
                  <div className="text-sm font-medium text-green-700">Correct</div>
                )}
                {hasAnswered && isSelected && !isCorrectOption && (
                  <div className="text-sm font-medium text-red-700">Wrong</div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && userAnswer && (
        <div className="mt-4 text-sm text-slate-700 bg-slate-50 p-3 rounded">
          {question.explanation}
        </div>
      )}
    </div>
  );
}
