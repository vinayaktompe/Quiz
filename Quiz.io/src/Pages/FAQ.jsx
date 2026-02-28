import { useState } from "react";

const faqData = [
  {
    id: 1,
    question: "How do I start a quiz?",
    answer: "Simply select a quiz category from the homepage and click the 'Start Quiz' button to begin."
  },
  {
    id: 2,
    question: "Is there a time limit for each quiz?",
    answer: "Yes, each quiz has a specific time limit depending on the difficulty level."
  },
  {
    id: 3,
    question: "Can I retake a quiz?",
    answer: "Yes, you can retake quizzes anytime to improve your score and performance."
  },
  {
    id: 4,
    question: "How is my score calculated?",
    answer: "Your score is calculated based on the number of correct answers and the time taken to complete the quiz."
  },
  {
    id: 5,
    question: "Can I see the correct answers after completing the quiz?",
    answer: "Yes, after submitting the quiz, you can review your answers along with the correct ones."
  },
  {
    id: 6,
    question: "Do I need to create an account to play?",
    answer: "You can play as a guest, but creating an account allows you to track your progress and ranking."
  },
  {
    id: 7,
    question: "How does the leaderboard work?",
    answer: "The leaderboard ranks users based on their total points and quiz performance."
  },
  {
    id: 8,
    question: "What happens if I close the quiz midway?",
    answer: "If you close the quiz before submitting, your progress may not be saved."
  }
];

 function FAQ() {
  const [activeId, setActiveId] = useState(null);

  const toggleFAQ = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold text-center mb-6">FAQ</h2>

      {faqData.map((item) => (
        <div
          key={item.id}
          className="border rounded-lg mb-4 shadow-md"
        >
          <button
            onClick={() => toggleFAQ(item.id)}
            className="w-full text-left p-4 font-semibold flex justify-between items-center"
          >
            {item.question}
            <span>{activeId === item.id ? "-" : "+"}</span>
          </button>

          {activeId === item.id && (
            <div className="p-4 bg-gray-100">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
export default FAQ