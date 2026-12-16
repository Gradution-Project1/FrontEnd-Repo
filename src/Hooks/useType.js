import { useEffect, useState } from "react"

export default function useType(message,speed=50){
    const [text, settext] = useState('')
     useEffect(() => {
      settext('')
    let index = 0
    let timeout
    function type() {
      if (index < message.length) {
        settext(message.slice(0, index + 1))
        index++
        timeout = setTimeout(() => {
          type()
        }, speed);
      } else {
        timeout = setTimeout(() => {
          settext('')
          index = 0
          type()
        }, 1500);
      }

    }
    type()
    return () => clearTimeout(timeout)
  },[message])
  return text

}