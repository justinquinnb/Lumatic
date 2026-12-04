import styles from "./colornode.module.css";
import {useState} from "react";

export default function ColorNode() {
  const [color, setColor] = useState(getRandomColor());

  return (
      <div className={styles.colorNode} style={{backgroundColor: color}}>
        <input type="text" required placeholder="Color 1"/>
        <input type="color" value={color} required placeholder={color} onInput={(event) => {
          setColor(event.currentTarget.value)
        }}/>
      </div>
  )
}

function getRandomColor(): string {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}