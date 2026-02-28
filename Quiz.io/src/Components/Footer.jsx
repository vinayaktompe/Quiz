import { Copyright, MessageCircleQuestionMark } from "lucide-react"

const Footer = () => {
  return (
    <div className="h-[50%] w-full bg-gray-900 text-gray-300 p-20 flex justify-between items-center text-lg">
        <h2 className="text-3xl flex gap-2 items-center font-bold text-emerald-500 cursor-pointer"><MessageCircleQuestionMark strokeWidth={3} size={35} color="red" />Quiz.io</h2>
        <div className="flex items-center gap-2">
            <Copyright size={15} />
            2026 Triple Syntax
        </div>
        <div>All rights reserved.</div>
    </div>
  )
}

export default Footer