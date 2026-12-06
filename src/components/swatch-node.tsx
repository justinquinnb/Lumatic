import styles from "./swatchnode.module.css";
import {useRef, useState} from "react";
import {getFgFromBg, getRandomHexCode} from "../utils/color.ts";
import {Edit} from "@material-symbols-svg/react/outlined";
import NodeHandle from "./node-handle.tsx";

export default function SwatchNode() {
  const [colorCode, setColorCode] = useState(getRandomHexCode());
  const [colorName, setColorName] = useState<string>("Color 1");
  const [fgColorCode, setFgColorCode] = useState(getFgFromBg(colorCode));
  const [prevNonBlankColorName, setPrevNonBlankColorName] = useState<string>(colorName);

  const colorInputRef = useRef<HTMLInputElement>(null);
  const editNameButtonRef = useRef<HTMLButtonElement>(null);
  const colorNameInputRef = useRef<HTMLTextAreaElement>(null);
  const swatchRef = useRef<HTMLDivElement>(null);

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
    if (event.key === "Enter" || event.key === "Tab" || event.key === "Escape") {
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

  const onColorInput = (event: React.InputEvent<HTMLInputElement>) => {
    setColorCode(event.currentTarget.value);
    setFgColorCode(getFgFromBg(event.currentTarget.value));
  }

  return (
      <div className={styles.swatchNode}
           style={{
             "--swatch-color": colorCode,
             "--swatch-text-color": fgColorCode
           } as React.CSSProperties}>
        <NodeHandle nodeRef={swatchRef} />
        <div className={styles.swatch} ref={swatchRef}>
          <button
              className={styles.selectorButton}
              onClick={openColorPicker}
              aria-label="Choose swatch color"
          />
          <input
              ref={colorInputRef}
              type="color"
              value={colorCode}
              onInput={onColorInput}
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
            <p className={styles.colorName}>{colorName} <Edit width={24} height={24} className={styles.editIcon}/></p>
          </button>
          <textarea name={"test"} maxLength={16} required placeholder={colorName}
                    ref={colorNameInputRef}
                    className={`${styles.editNameInput} ${styles.colorName} color-name`}
                    value={colorName}
                    onInput={onColorNameInput}
                    onKeyDown={onColorNameEnter}
                    onBlur={endColorNameInput} hidden/>
        </div>
      </div>
  )
}
