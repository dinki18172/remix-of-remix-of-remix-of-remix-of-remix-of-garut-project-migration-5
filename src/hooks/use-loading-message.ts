import { useEffect, useState } from "react";
import { LOADING_MESSAGES } from "@/data/loading-messages";

let nextMessage = 0;

export function useLoadingMessage() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const advance = () => {
      setIndex(nextMessage);
      nextMessage = (nextMessage + 1) % LOADING_MESSAGES.length;
    };
    advance();
    const timer = setInterval(advance, 2500);
    return () => clearInterval(timer);
  }, []);
  return LOADING_MESSAGES[index] ?? LOADING_MESSAGES[0];
}