import React from 'react'
import { motion } from 'framer-motion'

function PageTransition() {
  return (
     <motion.div
  className="fixed bg-transparent top-0 left-0 z-[999] w-full h-[100%] overflow-hidden"
  animate={{
    height:0
  }}
  transition={{
    // duration:1,
    // delay:2
  }}
  onWheel={(e) => e.preventDefault()}
  onTouchMove={(e) => e.preventDefault()}
>
{/* 1st */}
    <motion.div 
        className=" z-[9999] bg-black backdrop-blur-sm w-full h-[100%]] overflow-hidden"
        animate={{
    height:0
  }}
  transition={{
    duration:1,
    // delay:1,
    type: "spring",
    stiffness: 20,
    damping: 10
  }}
  onWheel={(e) => e.preventDefault()}
  onTouchMove={(e) => e.preventDefault()}
  >
    
    </motion.div>
{/* 2nd */}
    <motion.div 
        className=" z-[9999] bg-black/30 rounded-b-[50px] backdrop-blur-sm w-full h-[100%] overflow-hidden"
            animate={{
    height:0
  }}
  transition={{
    duration:1,
    delay:1,
    type: "spring",
    stiffness: 10,
    damping: 5
  }}
  onWheel={(e) => e.preventDefault()}
  onTouchMove={(e) => e.preventDefault()}
  >
    </motion.div>

</motion.div>
  )
}

export default PageTransition