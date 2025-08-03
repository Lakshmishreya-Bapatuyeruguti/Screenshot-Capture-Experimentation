import { useRef, useState, useEffect } from "react";

export const useScreenshotRestriction = () => {
  const keysPressedRef = useRef({});
  const [possibleScreenshot, setPossibleScreenshot] = useState(false);
  const timerRef = useRef(null);
  const additionalKeyPressedRef = useRef(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      keysPressedRef.current[event.code] = true;

      const isCmdPressed =
        keysPressedRef.current["MetaLeft"] ||
        keysPressedRef.current["MetaRight"];
      const isShiftPressed =
        keysPressedRef.current["ShiftLeft"] ||
        keysPressedRef.current["ShiftRight"];
      const totalKeysPressed = Object.keys(keysPressedRef.current).length;

      const isOnlyCmdShift =
        isCmdPressed && isShiftPressed && totalKeysPressed === 2;

      const isPrintScreen =
        event.code === "PrintScreen" || event.key === "PrintScreen";

      const isLinuxScreenshotCombo = isShiftPressed && isPrintScreen;

      if (isOnlyCmdShift && !timerRef.current) {
        additionalKeyPressedRef.current = false;
        timerRef.current = setTimeout(() => {
          if (!additionalKeyPressedRef.current) {
            console.warn("mac screenshot attempt inferred");
            setPossibleScreenshot(true);
          }
          timerRef.current = null;
        }, 1000);
      }

      if (isCmdPressed && isShiftPressed && totalKeysPressed > 2) {
        additionalKeyPressedRef.current = true;
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      }

      if (isPrintScreen || isLinuxScreenshotCombo) {
        console.warn("PrintScreen key detected on keydown");
        setPossibleScreenshot(true);
      }
    };

    const handleKeyUp = (event) => {
      const isPrintScreen =
        event.code === "PrintScreen" || event.key === "PrintScreen";

      if (isPrintScreen) {
        console.warn("PrintScreen key detected on keyup");
        setPossibleScreenshot(true);
      }

      delete keysPressedRef.current[event.code];
      if (
        event.code === "MetaLeft" ||
        event.code === "MetaRight" ||
        event.code === "ShiftLeft" ||
        event.code === "ShiftRight"
      ) {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        additionalKeyPressedRef.current = false;
      }
    };

    const handleContextMenu = () => {
      console.warn("Right-click to open context menu detected!");
      setPossibleScreenshot(true);
    };

    const handleClick = () => {
      if (possibleScreenshot) {
        console.log("User clicked after screenshot — removing blur");
        setPossibleScreenshot(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("click", handleClick);
    window.addEventListener("contextmenu", handleContextMenu);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("contextmenu", handleContextMenu);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [possibleScreenshot]);

  return { possibleScreenshot };
};
