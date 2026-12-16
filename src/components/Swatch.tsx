import styles from "./swatch.module.css";
import {useEffect, useRef, useState} from "react";
import {getFgFromBg, getRandomHexCode} from "../utils/color.ts";
import {Edit} from "@material-symbols-svg/react/outlined";
import type SwatchNode from "../types/SwatchNode";
import {useAppDispatch} from "../store/PaletteStore.ts";
import {editColorCode, editColorName} from "../store/SwatchNodesSlice.ts";

export default function Swatch({swatch}: { swatch: SwatchNode }) {
  const [colorCode, setColorCode] = useState(swatch ? swatch.code : getRandomHexCode());
  const [colorName, setColorName] = useState<string>(swatch ? swatch.name : "New Color");
  const [fgColorCode, setFgColorCode] = useState(getFgFromBg(colorCode));
  const [prevNonBlankColorName, setPrevNonBlankColorName] = useState<string>(colorName);
  const [isEditingColorName, setIsEditingColorName] = useState(false);

  const colorInputRef = useRef<HTMLInputElement>(null);
  const staticColorNameRef = useRef<HTMLButtonElement>(null);
  const colorNameInputRef = useRef<HTMLTextAreaElement>(null);
  const swatchRef = useRef<HTMLDivElement>(null);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isEditingColorName) return;

    const colorNameInput = colorNameInputRef.current;
    if (!colorNameInput) return;

    colorNameInput.focus();
    const len = colorNameInput.value.length;
    colorNameInput.setSelectionRange(len, len);
  }, [isEditingColorName]);

  const openColorPicker = () => {
    colorInputRef.current?.click();
  }

  const startColorNameInput = () => {
    setIsEditingColorName(true);
  }

  const onColorNameEnter = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" || event.key === "Tab" || event.key === "Escape") {
      colorNameInputRef.current?.blur();
      endColorNameInput();
    }
  }

  const endColorNameInput = () => {
    if (!isEditingColorName) return;

    setIsEditingColorName(false);

    if (colorName !== "") {
      setPrevNonBlankColorName(colorName);
    } else {
      setColorName(prevNonBlankColorName);
    }
  }

  const onColorNameInput = (event: React.InputEvent<HTMLTextAreaElement>) => {
    setColorName(event.currentTarget.value);
    dispatch(editColorName({id: swatch.id, name: event.currentTarget.value}));
  }

  const onColorInput = (event: React.InputEvent<HTMLInputElement>) => {
    setColorCode(event.currentTarget.value);
    setFgColorCode(getFgFromBg(event.currentTarget.value));
  }

  return (
      <div className={styles.swatchNode}
           style={{
             "--swatch-color": colorCode,
             "--text-color": fgColorCode
           } as React.CSSProperties}>
        {/*<NodeHandle nodeRef={swatchRef}/>*/}
        <div className={styles.swatch} ref={swatchRef}>
          {/* Color Picker Input*/}
          <input
              ref={colorInputRef}
              type="color"
              value={colorCode}
              onInput={onColorInput}
              onChange={event => dispatch(editColorCode({id: swatch.id, code: event.currentTarget.value}))}
              className={styles.colorPicker}
              hidden
          />

          {/* Swatch Content */}
          <button
              className={styles.openPickerButton}
              onClick={openColorPicker}
              aria-label="Choose swatch color"
          />

          <div className={styles.colorCode}>
            <span className={styles.colorCodeText}>{colorCode}</span>
            <button className={`${styles.editColorCodeButton} ${styles.editButton}`}
                    aria-label="Open color picker"
                    onClick={openColorPicker}>
              <Edit width={"1rem"} height={"1rem"} className={styles.editIcon}/>
            </button>
          </div>

          <div className={styles.colorName}>
            {
              isEditingColorName ?
                  (
                      <textarea maxLength={16} required placeholder={colorName} rows={1}
                                ref={colorNameInputRef}
                                className={`${styles.colorNameText} ${styles.editableColorName} color-name`}
                                value={colorName}
                                onInput={onColorNameInput}
                                onKeyDown={onColorNameEnter}
                                onBlur={endColorNameInput}/>
                  ) : (
                      <span ref={staticColorNameRef}
                            className={`${styles.colorNameText} ${styles.staticColorName} color-name`}>
                        <span>{colorName}</span>
                        <button
                            className={`${styles.editColorNameButton} ${styles.editButton}`}
                            aria-label="Edit color name"
                            onClick={startColorNameInput}
                        >
                          <Edit width={"1.3rem"} height={"1.3rem"} className={styles.editIcon}/>
                        </button>
                      </span>
                  )
            }
          </div>
        </div>
      </div>
  )
}
