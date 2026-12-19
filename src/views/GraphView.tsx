import SwatchTrack from "@/components/SwatchTrack.tsx";

export default function GraphView() {
  return (
      <div className={"w-full h-full"} style={{display: "grid", gridTemplateColumns: "1fr 2fr 2fr"}}>
        <SwatchTrack className={"w-full h-full"}/>
      </div>
  )
}