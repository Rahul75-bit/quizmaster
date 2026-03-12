function handleSelect(optionObj) {
  const q = shuffledQuestions[index];
  const selectedIndex = optionObj.i;
  const correct = selectedIndex === q.answer;

  setAnswers((prev) => ({ ...prev, [q.id]: { selected: selectedIndex, correct } }));
  if (correct) setScore((s) => s + 1);


}
