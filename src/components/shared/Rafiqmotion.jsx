import React from 'react'
import body from '../../assets/cloud-body.png'
import mouth from '../../assets/Vector (1).png'
import eye from '../../assets/Vector.png'
import { AnimatePresence, motion } from "motion/react"
import hand from '../../assets/hand.png'
import think from '../../assets/think.png'
import dot from '../../assets/dot.png'
import { email } from 'zod'

export default function Rafiqmotion({state,ispasswordfocused}) {
    const bodyvariants={
        idle:{y:[0,-8,0],scale:[1,1.2,1],transition:{duration:2,repeat:Infinity}},
        thinking:{rotate:[0,-8,8,0],y:[0,-3,0],transition:{duration:2,repeat:Infinity}},
        happy:{y: [0, -20, 0], rotate: [0, 10, 0],transition:{duration:0.5,repeat:2}},
        sad:{y:8,rotate:-3,transition:{duration:0.5}},
        passfocused:{rotate:[0,-8,8,0],y:[0,-3,0],transition:{duration:2,repeat:Infinity}},
        emailfocused:{rotate:[0,-8,8,0],y:[0,-7,0],transition:{duration:2,repeat:Infinity}}

    }
    const lefteyevariants={
        idle:{opacity:1,scaleY:[1,0.1,1],transition:{duration:0.2,repeat:Infinity,repeatDelay:3}},
        thinking:{opacity:1,y:-15,scaleY:[1,0.1,1],transition:{duration:0.3,ease:'easeOut'}},
        happy:{opacity:1,scale:[1,1.2,1],scaleY:[1,0.1,1],transition:{duration:1}},
        passfocused:{opacity:1,y:-15,scaleY:[1,0.1,1],transition:{duration:0.3,ease:'easeOut'}},
        emailfocused:{opacity:1,scale:0.8,scaleY:[1,0.1,1],transition:{duration:0.3,ease:'easeOut'}}

    }
     const righteyevariants={
        idle:{opacity:1,scaleY:[1,0.1,1],transition:{duration:0.2,repeat:Infinity,repeatDelay:3}},
        thinking:{opacity:1,y:-15,scaleY:[1,0.1,1],transition:{duration:0.3,ease:'easeOut'}},
        happy:{opacity:1,scale:[1,1.2,1],scaleY:[1,0.1,1],transition:{duration:1}},
        passfocused:{opacity:1,y:-15,scaleY:[1,0.1,1],transition:{duration:0.3,ease:'easeOut'}},
        emailfocused:{opacity:1,scale:1.2,scaleY:[1,0.1,1],transition:{duration:0.3,ease:'easeOut'}}

    }
    const mouthvariants={
        idle:{scale:1},
        thinking:{y:2},
        happy:{scale:1.6,transition:{duration:0.5}},
        sad:{y:4,transition:{duration:0.2}},
        
    }
  return <>
  
  <div className='bg-[#162E6399] border border-[#334E88B2] rounded-2xl relative p-5'>
    <motion.img variants={bodyvariants} animate={state}   src={body} alt="rafiq"  />
    {state=='emailfocused'?<motion.img src={think} className='absolute top-[22%] left-[58%]'/>:''}

   <AnimatePresence mode='wait'>

     {ispasswordfocused?<>
    <motion.img key={`${state}closed_left`} variants={lefteyevariants} initial={state=='idle'?{}:{opacity:0}} animate={state} exit={{opacity:0}}  src={hand}  alt="rafiq"  className='absolute top-1/3 left-1/3' />
    <motion.img key={`${state}closed_right`} variants={righteyevariants} initial={state=='idle'?{}:{opacity:0}} animate={state} exit={{opacity:0}}  src={hand} alt="rafiq"  className='absolute top-1/3 right-1/3' />
    </>:<>
    <motion.img key={`${state}open_left`} variants={lefteyevariants} initial={state=='idle'?{}:{opacity:0}} animate={state} exit={{opacity:0}}  src={eye}  alt="rafiq"  className='absolute  top-1/3 left-1/3' />
    <motion.img key={`${state}open_right`} variants={righteyevariants} initial={state=='idle'?{}:{opacity:0}} animate={state} exit={{opacity:0}} src={eye} alt="rafiq"  className='absolute  top-1/3 right-1/3' />
    </>}
   </AnimatePresence>
    {ispasswordfocused?''
:state=='emailfocused'?<motion.img variants={mouthvariants} animate={state} src={dot} alt="rafiq"  className='top-[58%] left-1/2 -translate-x-1/2 absolute' />:<motion.img variants={mouthvariants} animate={state} src={mouth} alt="rafiq"  className='top-[58%] left-1/2 -translate-x-1/2 absolute' />}
  </div>
  
  </>
}
