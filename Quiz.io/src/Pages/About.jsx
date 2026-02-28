

const About = () => {
  return (
    <div className='fullPage gap-7'>
      <h2 className="self-start text-3xl uppercase text-gray-400 font-semibold tracking-wider underline">About</h2>
      <h2 className="text-5xl flex gap-2 items-center font-bold text-emerald-700">Quiz.io</h2>
      <div className="text-2xl font-semibold p-8 shadow-sm shadow-gray-400 rounded-lg text-gray-800 flex flex-col gap-4">
          <h3>Quiz.io is a smart, AI-powered quiz generator designed to transform your ideas, text, and documents into engaging, high-quality quizzes in seconds. Whether you’re a student preparing for exams, a teacher creating assessments, or a professional building training materials, Quiz.io makes quiz creation effortless and enjoyable with no manual question writing required.</h3>
          <h3>With Quiz.io, you can generate quizzes directly from prompts, paste your notes or study material, or upload documents such as PDFs and files. Our advanced AI analyzes your content and instantly creates accurate, well-structured questions, helping you save time while making learning more interactive, effective, and fun.</h3>
      </div>
    </div>
  )
}

export default About