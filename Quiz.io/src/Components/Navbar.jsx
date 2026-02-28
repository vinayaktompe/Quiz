import { MessageCircleQuestionMark, Moon } from "lucide-react"
import AppPages from "./AppPages"
import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <div className="w-full py-3 h-[10%] px-5 flex justify-between items-center shadow-sm shadow-gray-300">
        <h2 className="text-3xl flex gap-2 items-center font-bold text-emerald-700 cursor-pointer"><MessageCircleQuestionMark strokeWidth={3} size={35} color="red" />Quiz.io</h2>
        <AppPages />
        <div className="flex gap-3 items-center">
            <Link className="btn bg-red-600" to={'/signin'}>Sign In</Link>
            <div className="flex items-center gap-1 px-3 py-1 bg-emerald-600 rounded-full text-md font-medium cursor-pointer mode"><Moon strokeWidth={3} size={18} color="#F5F2F2" />Dark</div>
            <Link to={'/Profile'}><div className="h-10 w-10 bg-green-900 rounded-full"></div></Link>
        </div>
    </div>
  )
}

export default Navbar