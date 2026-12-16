import './App.css'
import SwatchTrack from "./components/SwatchTrack.tsx";
import type {SwatchNodesState} from "./store/SwatchNodesSlice.ts";
import {useAppSelector} from "./store/PaletteStore.ts";

export default function App() {
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);

  return (
    <>
      <SwatchTrack />
      <p>{swatchNodes[1]?.name}: {swatchNodes[1]?.code}</p>
    </>
  )
}
