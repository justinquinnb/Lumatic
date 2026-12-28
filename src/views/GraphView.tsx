import type {SwatchNodesState} from "@/store/SwatchNodesSlice.ts";
import {createNewSwatch} from "@/store/SwatchNodesSlice.ts";
import {useAppDispatch, useAppSelector} from "@/store/LumaticStore.ts";
import {addSwitch, type SwitchNodesState} from "@/store/SwitchNodesSlice.ts";
import {type ContextNodesState, createNewContext} from "@/store/ContextNodesSlice.ts";
import NodeTray from "@/components/NodeTray.tsx";
import SwatchCard from "@/components/SwatchCard.tsx";
import SwitchCard from "@/components/SwitchCard.tsx";
import ContextCard from "@/components/ContextCard.tsx";
import type SwitchNode from "@/types/SwitchNode.ts";
import {createRandomSwitchNode} from "@/utils/random-dependent-node.ts";

export default function GraphView() {
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);
  const switchNodes: SwitchNodesState = useAppSelector(state => state.switchNodes);
  const contextNodes: ContextNodesState = useAppSelector(state => state.contextNodes);
  const dispatch = useAppDispatch();

  const sampleContextInputs: SwitchNode[] = [switchNodes[0], switchNodes[1]];

  return (
      <div className={"w-full h-full"}
           style={{display: "grid", gridTemplateColumns: "1fr 2fr 2fr"}}>
        <NodeTray nodeCreator={() => dispatch(createNewSwatch())}
                  addButtonLabel={"Add new SwatchCard node"}
                  className={"w-full h-full"}>
          {Object.entries(swatchNodes).map(([id, swatchNode]) => (
              <SwatchCard key={id} colorSwatch={swatchNode} className={`w-2/5`}/>
          ))}
        </NodeTray>
        <NodeTray
            nodeCreator={() => dispatch(addSwitch(createRandomSwitchNode(swatchNodes, switchNodes)))}
            addButtonLabel={"Add new Switch node"} className={"w-full h-full"}>
          {Object.entries(switchNodes).map(([id, switchNode]) => (
              <SwitchCard key={id} colorSwitch={switchNode} className={`w-2/5`}/>
          ))}
        </NodeTray>
        <NodeTray nodeCreator={() => dispatch(createNewContext({
          bgColorId: sampleContextInputs[0].lightColorId,
          fgColorId: sampleContextInputs[0].darkColorId
        }))}
                  addButtonLabel={"Add new Context node"}
                  className={"w-full h-full"}>
          {Object.entries(contextNodes).map(([id, contextNode]) => (
              <ContextCard key={id} colorContext={contextNode} className={`w-2/5`}/>
          ))}
        </NodeTray>
      </div>
  )
}