import Home from "../Pages/Home"
import About from "../Pages/About"
import Features from "../Pages/Features"
import Working from "../Pages/Working"
import FAQ from "../Pages/FAQ"
import Contact from "../Pages/Contact"
import SignIn from "../Pages/SignIn"
import { Route, Routes } from "react-router-dom"
import QuizGenerator from "../Pages/QuizGenerator"
import QuizPage from "./QuizPage"
import Score from "../Pages/Score"
import Profile from "../Pages/Profile"
import AdminPage from "../Pages/AdminPage"
import Login from "../Pages/Login"
import ResultPage from "../Pages/Resultpage"

const MainContent = () => {
  return (
    <div className='h-[90%] p-10 overflow-auto'>
        <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/generate-quiz" element={<QuizGenerator/>}/>
        <Route path="/quiz" element={<QuizPage/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/features" element={<Features/>}/>
        <Route path="/working" element={<Working/>}/>
        <Route path="/faqs" element={<FAQ/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/ScoreCard" element={<Score/>}/>
         <Route path="/Profile" element={<Profile/>}/>
         <Route path="/AdminPage" element={<AdminPage/>} />
         
         <Route path="/login" element={<Login/>}/>
         <Route path='/' element={<Login/>}/>
         <Route path="/result" element={<ResultPage/>} />
      </Routes>
    </div>
  )
}

export default MainContent