
import {
  useState,
  useEffect,
  useRef,
} from 'react'

const TOAST_DURATION = 3000

export function useToast() {
  const [message, setMessage] = useState<
    string | null
  >(null)

  const timeoutRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null)

  function clearTimer() {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  function dismissToast() {
    clearTimer()
    setMessage(null)
  }

  function showToast(newMessage: string) {
    clearTimer()

    setMessage(newMessage)

    timeoutRef.current = setTimeout(() => {
      setMessage(null)
      timeoutRef.current = null
    }, TOAST_DURATION)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return {
    message,
    showToast,
    dismissToast,
  }
}
