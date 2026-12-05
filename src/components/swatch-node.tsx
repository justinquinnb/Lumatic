import styles from "./swatchnode.module.css";
import {useRef, useState} from "react";
import {getFgFromBg, getRandomHexCode} from "../utils/color.ts";

export default function SwatchNode() {
  const [colorCode, setColorCode] = useState(getRandomHexCode());
  const [colorName, setColorName] = useState<string>("Color 1");
  const [prevNonBlankColorName, setPrevNonBlankColorName] = useState<string>(colorName);

  const colorInputRef = useRef<HTMLInputElement>(null);
  const editNameButtonRef = useRef<HTMLButtonElement>(null);
  const colorNameInputRef = useRef<HTMLTextAreaElement>(null);

  const openColorPicker = () => {
    colorInputRef.current?.click();
  }

  const startColorNameInput = () => {
    editNameButtonRef.current?.setAttribute("hidden", "");
    colorNameInputRef.current?.removeAttribute("hidden");

    colorNameInputRef.current?.focus();
    colorNameInputRef.current?.setSelectionRange(
        colorNameInputRef.current?.value.length, colorNameInputRef.current?.value.length);
  }

  const onColorNameEnter = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter") {
      colorNameInputRef.current?.blur();
      endColorNameInput();
    }
  }

  const endColorNameInput = () => {
    editNameButtonRef.current?.removeAttribute("hidden");
    colorNameInputRef.current?.setAttribute("hidden", "");

    if (colorName !== "") {
      setPrevNonBlankColorName(colorName);
    } else {
      setColorName(prevNonBlankColorName);
    }
  }

  const onColorNameInput = (event: React.InputEvent<HTMLTextAreaElement>) => {
    setColorName(event.currentTarget.value);
  }

  return (
      <div className={styles.swatchNode}
           style={{
             "--swatch-color": colorCode,
             "--text-color": getFgFromBg(colorCode, 0.05, 0.95)
           } as React.CSSProperties}>
        <button
            className={styles.selectorButton}
            onClick={openColorPicker}
            aria-label="Choose swatch color"
        />
        <input
            ref={colorInputRef}
            type="color"
            value={colorCode}
            onInput={(event) => setColorCode(event.currentTarget.value)}
            className={styles.colorPicker}
            hidden
        />

        <p className={styles.colorCode}>{colorCode}</p>

        <button
            className={`${styles.editNameButton} color-name`}
            aria-label="Edit color name"
            onClick={startColorNameInput}
            ref={editNameButtonRef}
        >
          <p>{colorName}</p>
          {/*  edit icon */}
        </button>
        <textarea name={"test"} maxLength={16} required placeholder={colorName}
                  ref={colorNameInputRef}
                  className={`${styles.editNameInput} color-name`}
                  value={colorName}
                  onInput={onColorNameInput}
                  onKeyDown={onColorNameEnter}
                  onBlur={endColorNameInput} hidden/>
      </div>
  )
}
