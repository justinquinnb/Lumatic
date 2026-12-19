import './App.css'
import GraphView from "@/views/GraphView.tsx";
import SwitcherBar from "@/components/SwitcherBar.tsx";

export default function App() {
  return (
      <main className={"w-full h-dvh"}>
        <GraphView/>
        <SwitcherBar className="fixed bottom-4 left-1/2 z-10 translate-x-[-50%]"/>
      </main>
  )
}
