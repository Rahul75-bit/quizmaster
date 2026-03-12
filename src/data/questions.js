// Sample questions for the quiz
const questions = [
  {
    id: 1,
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: 3,
    explanation: "JavaScript is the language that runs natively in browsers.",
  },
  {
    id: 2,
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars SUVs Sailboats",
    ],
    answer: 1,
    explanation: "CSS stands for Cascading Style Sheets.",
  },
  {
    id: 3,
    question: "Which HTML tag defines an unordered list?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    answer: 1,
    explanation: "<ul> defines an unordered list; each item uses <li>.",
  },
  {
    id: 4,
    question:
      "Which React hook is used to manage local state in a functional component?",
    options: ["useEffect", "useState", "useReducer", "useMemo"],
    answer: 1,
    explanation: "useState is used for local state in functional components.",
  },
  {
    id: 5,
    question:
      "What is React.js?",
    options: ["Open-source JavaScript back-end library", "JavaScript front-end library to create a database", "Free and open-source JavaScript front-end library", " None of the mentioned"],
    answer: 2,
    explanation: "React.js is a free and open-source JavaScript front-end library for creating user interfaces and UI components. It’s also referred to as React or ReactJS.",
  },
  {
    id: 6,
    question:
      "React.js is primarily used for which of the following?",
    options: ["Backend Development", "Database Management", "Frontend Development", "Mobile App Development"],
    answer: 2,
    explanation: "React.js is a JavaScript library designed for building user interfaces, specifically for the frontend of web applications. It helps developers efficiently create interactive UIs with minimal effort.",
  },
  {
    id: 7,
    question:
      "Which of the following acts as the input of a class-based component?",
    options: [" Class", "Props", "Factory", "None of the mentioned"],
    answer: 1,
    explanation: "React allows users to pass information to a Component using props. Props are kind of global variable or object.",
  },
  {
    id: 8,
    question:
      " React.js is written in which of the following language?",
    options: ["C", " C++", "JavaScript", "Java"],
    answer: 2,
    explanation: "React Native is built on a JavaScript based React.js framework. This is a significant benefit, given that JavaScript is such a widely used language.",
  },
  {
    id: 9,
    question:
      "How many elements can a valid react component return?",
    options: [" React doesn’t return element", "1 Element", "More than 1 element", " None of the mentioned"],
    answer: 1,
    explanation: " A valid react component can return only one element.",
  },
  {
    id: 10,
    question:
      "In which of the following directory React Components are saved?",
    options: ["Inside js/components/", "Inside components/js/", " Inside vendor/js/components/", " Inside vendor/components/"],
    answer: 0,
    explanation: "Inside js/components/ directory React Components are saved.",
  },
];

export default questions;

// const questions = [
//   {
//     id: 1,
//     question: "jab ladki bole nahi jana dusri ladki ke pass to kya kare?",
//     options: ["Baat maan le, Surkachhit rahe", "apna dabdaba bnayae rakhe", "Na bolne pr jaan bhi jaa skti hai", "Dil pr pathar rakh maan le"],
//     answer: 2,
//     explanation: "You'r safe now.",
//   },
// ];
// export default questions;