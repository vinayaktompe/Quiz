import { Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Home = () => {
      const navigate = useNavigate();
   
  return (
    <div className="fullPage gap-7">
        <p className="flex gap-2 items-center font-normal text-gray-600 text-lg px-6 py-2 bg-emerald-300/50 rounded-full"><Brain strokeWidth={2} size={25}/> AI-Powered Quiz Generation</p>
        <h1 className="text-8xl font-semibold text-center flex flex-col py-3"><span className="text-emerald-700">Generate Quizzes at the</span> <span className="text-red-500/75">Speed of Thought.</span></h1>
        <p className="text-2xl text-center font-normal text-gray-600 flex flex-col"><span>Empowering educators and learners with AI-generated quizzes that improve understanding,</span> <span>retention, and performance.AI-powered learning that adapts to you.</span></p>
        <button onClick={() => {navigate('/generate-quiz')}} className="text-3xl font-semibold px-5 py-1 rounded-sm cursor-pointer text-gray-200 bg-blue-500 active:scale-95">Get Started</button>
    </div>
  )
}

export default Home;