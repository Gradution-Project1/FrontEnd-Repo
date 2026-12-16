import logo from '../../../../assets/Logo 1.png'
import rafiq from '../../../../assets/Frame 2.png'
import { motion } from "motion/react"
import useType from '../../../../Hooks/useType'
import Rafiqmotion from '../../../../components/shared/Rafiqmotion'
import { useState } from 'react'


export default function Loginhero({ispasswordfocused,rafiqstate}) {
  const message = rafiqstate=='passfocused'?'I’m not looking, I promise!':rafiqstate=='emailfocused'?'Hmm, Where should we send your badges?':"Hi there! Ready to continue your coding adventure?"
  const text = useType(message)
 

  return <>
    <section className="bg-[#0E2149] p-5 h-screen overflow-hidden flex flex-col      relative top-0 lg:col-span-2 after:w-25 after:h-25 after:rounded-full after:bg-[#3D6FE81A] after:absolute after:-top-5 after:-right-5 before:w-25 before:h-25 before:rounded-full before:bg-[#3D6FE81A] before:absolute before:-bottom-5 before:-left-3 ">
      <motion.div
      initial={{y:100,
        opacity:0
      }}
      animate={{y:0,opacity:1}}
      transition={{duration:2}}
      
      className="logo">
        <img src={logo} alt="shater" />

      </motion.div>
      <div className='grow  flex  flex-col items-center justify-center  '>
        <div className=' flex justify-center flex-col items-center'>
          <motion.div
            animate={{
              y: [0, -8, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}

            className='bg-white mb-4  py-2 px-5 w-3/4 rounded-xl relative'>

            <p className='text-[#3D6FE8] relative text-sm font-bold  '>
              <span className='invisible'>{message}</span>
              <span className='absolute inset-0 '>{text}</span>

            </p>
            <span className='w-4 h-4 bg-white left-1/2 -translate-x-1/2 absolute rotate-45'></span>

          </motion.div>
          <Rafiqmotion state={rafiqstate} ispasswordfocused={ispasswordfocused}/>
        </div>
      </div>

    </section>
  </>
}
