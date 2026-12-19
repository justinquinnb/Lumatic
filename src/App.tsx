import './App.css'
import SwatchTrack from "@/components/SwatchTrack.tsx";

export default function App() {
  return (
    <div style={{display: "grid", gridTemplateColumns: "1fr 2fr 2fr"}} className={"w-screen h-screen"}>
      <SwatchTrack className={"w-full h-full"}/>
    </div>
  )
}
