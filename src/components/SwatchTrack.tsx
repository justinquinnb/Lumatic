import {Add} from "@material-symbols-svg/react/outlined";
import {useAppDispatch, useAppSelector} from "../store/LumaticaStore.ts";
import Swatch from "./Swatch.tsx";
import {createNewSwatch, type SwatchNodesState} from "../store/SwatchNodesSlice.ts";

export default function SwatchTrack({className}: { className?: string }) {
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);
  const dispatch = useAppDispatch();

  return (
      <div
          className={`${className} flex flex-row flex-wrap items-center content-start gap-4 p-10 
          overflow-y-auto scrollbar-thin scroll-smooth scroll-fade scrollbar-gutter-stable 
          scrollbar-track-card scrollbar-thumb-accent`}>
        {Object.entries(swatchNodes).map(([id, swatchNode]) => (
            <Swatch key={id} swatch={swatchNode} className={`w-2/5`}/>
        ))}
        <div className={`w-2/5 flex justify-center`}>
          <button
              className={`aspect-square bg-accent corner rounded-full p-1 hover:shadow transition-shadow outline-1`}
              aria-label={`Add new swatch node`} onClick={() => dispatch(createNewSwatch())}>
            <Add width={"1.3rem"} height={"1.3rem"}/>
          </button>
        </div>
      </div>
  )
}
