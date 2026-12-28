import {Add} from "@material-symbols-svg/react";
import type {ReactNode} from "react";

export default function NodeTray({children, nodeCreator, addButtonLabel, className}: {
  children: ReactNode,
  nodeCreator: () => void,
  addButtonLabel: string,
  className: string
}) {
  return (
      <div
          className={`${className} flex flex-row flex-wrap items-center justify-center content-start gap-4 p-10 pb-20
          overflow-y-auto scrollbar-thin scroll-smooth scroll-fade scrollbar-gutter-stable 
          scrollbar-track-card scrollbar-thumb-accent`}>
        {children}
        <div className={`w-2/5 flex justify-center`}>
          <button
              className={`aspect-square bg-accent corner rounded-full p-1 hover:shadow transition-shadow outline-1`}
              aria-label={addButtonLabel} onClick={nodeCreator}>
            <Add width={"1.3rem"} height={"1.3rem"}/>
          </button>
        </div>
      </div>
  )
}

