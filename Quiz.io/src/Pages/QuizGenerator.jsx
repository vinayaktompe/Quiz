import { useState } from "react";
import GenerateQuiz from "../Components/GenerateQuiz";

const QuizGenerator = () => {
  const types = ["Prompt", "Text", "Document", "Random"];
  const [typeSelect, setTypeSelect] = useState("Prompt");

  return (
    <div className="fullPage gap-3 p-6">
      <h2 className="text-4xl font-semibold text-emerald-700">AI Quiz Generator</h2>
      <p className="text-xl text-gray-600 font-semibold mb-4">
        Generate quizzes from prompt, paste your notes, upload a document, or get random quizzes about computer science.
      </p>
      <div className="flex py-1 px-1 bg-gray-300 rounded-full text-md font-semibold mb-4">
        {types.map((t) => (
          <span
            key={t}
            onClick={() => setTypeSelect(t)}
            className={`px-5 py-1 cursor-pointer rounded-full transition-all duration-300
              ${typeSelect === t ? "bg-gray-100 text-blue-600 shadow" : "text-gray-600 shadow-gray-200 shadow-2xl"}
            `}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="h-[70%] w-full rounded-lg shadow-gray-600 shadow-xs">
        <GenerateQuiz type={typeSelect} />
      </div>
    </div>
  );
};

export default QuizGenerator;
