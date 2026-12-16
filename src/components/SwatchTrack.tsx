import {Add} from "@material-symbols-svg/react/outlined";
import styles from "./swatch-track.module.css";
import {useAppDispatch, useAppSelector} from "../store/PaletteStore.ts";
import Swatch from "./Swatch.tsx";
import {createNewSwatch, type SwatchNodesState} from "../store/SwatchNodesSlice.ts";

export default function SwatchTrack() {
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);
  const dispatch = useAppDispatch();

  return (
      <div className={styles.swatchTrack}>
        {Object.entries(swatchNodes).map(([id, swatchNode]) => (
            <Swatch key={id} swatch={swatchNode}/>
        ))}
        <button className={styles.addSwatchButton} aria-label={`Add new swatch node`} onClick={() => dispatch(createNewSwatch())}>
          <Add width={"1.3rem"} height={"1.3rem"} className={styles.addNodeIcon}/>
        </button>
      </div>
  )
}
