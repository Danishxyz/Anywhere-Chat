import { useEffect } from "react";
import useKeyboardSound from "../hooks/useKeyboardSound";

function ClickSoundProvider() {
  const { playRandomKeyStrokeSound } = useKeyboardSound();

  useEffect(() => {
    const handler = (e) => {
      // only respond to primary (left) clicks
      if (e.button !== 0) return;
      playRandomKeyStrokeSound();
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [playRandomKeyStrokeSound]);

  return null;
}

export default ClickSoundProvider;
