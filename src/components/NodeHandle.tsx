import {DragIndicator} from "@material-symbols-svg/react/outlined";
import styles from "./nodehandle.module.css"
import {useHover} from "../utils/use-hover.ts";
import type {RefObject} from "react";

export default function NodeHandle({nodeRef}: {nodeRef: RefObject<HTMLDivElement | null>}) {
  const isHovered = useHover(nodeRef);

  return (
      <div className={styles.nodeHandle} style={{opacity: (isHovered ? 1 : 0)}}>
        <svg width={24} height={80} className={`${styles.frame}`}>
          <path className={styles.handleShape} d="
            M 24 0
            A 12 12 0 0 1 12 12
            L 12 12
            A 12 12 0 0 0 0 24
            L 0 56
            A 12 12 0 0 0 12 68
            A 12 12 0 0 1 24 80
            Z
          "/>
        </svg>
        <DragIndicator className={styles.icon} width={24} height={24}/>
      </div>
  )
}