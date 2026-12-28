import './App.css'
import GraphView from "@/views/GraphView.tsx";
import QuickActionBar from "@/components/QuickActionBar.tsx";
import {Toaster} from "@/components/ui/toast.tsx";
import {useEffect} from "react";
import {useAppSelector} from "@/store/LumaticStore.ts";

export default function App() {
  const appTheme = useAppSelector((state) => state.viewSettings.appTheme);

  useEffect(() => {
    const root = document.documentElement;

    if (appTheme === "system") {
      root.style.removeProperty("color-scheme");
    } else {
      root.style.colorScheme = appTheme;
    }
  }, [appTheme]);

  return (
      <main className={"w-full h-dvh"}>
        <Toaster />
        <GraphView/>
        <QuickActionBar className="fixed bottom-4 left-1/2 z-10 translate-x-[-50%]"/>
      </main>
  )
}
