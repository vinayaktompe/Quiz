import Navbar from "./Components/Navbar"
import MainContent from "./Components/MainContent"
import Footer from "./Components/Footer"

const App = () => {
  return (
    <div className="h-screen w-full relative">
      <Navbar />
      <MainContent />
      <Footer />
     
    </div>
  )
}

export default App