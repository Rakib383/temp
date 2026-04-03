import { motion } from "motion/react"
import './App.css'



function App() {


  return (
   <>
<motion.div drag whileDrag={{
  scale:0.7
}} className="circle">

</motion.div>
   </>
  )
}

export default App
