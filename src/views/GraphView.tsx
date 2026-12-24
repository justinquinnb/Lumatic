import type {SwatchNodesState} from "@/store/SwatchNodesSlice.ts";
import {createNewSwatch} from "@/store/SwatchNodesSlice.ts";
import {useAppDispatch, useAppSelector} from "@/store/LumaticaStore.ts";
import {addSwitch, createNewSwitch, type SwitchNodesState} from "@/store/SwitchNodesSlice.ts";
import {type ContextNodesState, createNewContext} from "@/store/ContextNodesSlice.ts";
import NodeTrack from "@/components/NodeTrack.tsx";
import type SwatchNode from "@/types/SwatchNode.ts";
import ColorSwatch from "@/components/ColorSwatch.tsx";
import ColorSwitch from "@/components/ColorSwitch.tsx";
import ColorContext from "@/components/ColorContext.tsx";
import type SwitchNode from "@/types/SwitchNode.ts";
import {createRandomSwitchNode} from "@/utils/random-dependent-node.ts";

export default function GraphView() {
  const swatchNodes: SwatchNodesState = useAppSelector(state => state.swatchNodes);
  const switchNodes: SwitchNodesState = useAppSelector(state => state.switchNodes);
  const contextNodes: ContextNodesState = useAppSelector(state => state.contextNodes);
  const dispatch = useAppDispatch();

  const sampleSwitchSwatches: SwatchNode[] = [swatchNodes[0], swatchNodes[1]];
  const sampleContextInputs: SwitchNode[] = [switchNodes[0], switchNodes[1]];

  return (
      <div className={"w-full h-full"}
           style={{display: "grid", gridTemplateColumns: "1fr 2fr 2fr"}}>
        <NodeTrack nodeCreator={() => dispatch(createNewSwatch())}
                   addButtonLabel={"Add new ColorSwatch node"}
                   className={"w-full h-full"}>
          {Object.entries(swatchNodes).map(([id, swatchNode]) => (
              <ColorSwatch key={id} colorSwatch={swatchNode} className={`w-2/5`}/>
          ))}
        </NodeTrack>
        <NodeTrack
            nodeCreator={() => dispatch(addSwitch(createRandomSwitchNode(swatchNodes, switchNodes)))}
            addButtonLabel={"Add new Switch node"} className={"w-full h-full"}>
          {Object.entries(switchNodes).map(([id, switchNode]) => (
              <ColorSwitch key={id} colorSwitch={switchNode} className={`w-2/5`}/>
          ))}
        </NodeTrack>
        <NodeTrack nodeCreator={() => dispatch(createNewContext({
          bgColorId: sampleContextInputs[0].lightColorId,
          fgColorId: sampleContextInputs[0].darkColorId
        }))}
                   addButtonLabel={"Add new Context node"}
                   className={"w-full h-full"}>
          {Object.entries(contextNodes).map(([id, contextNode]) => (
              <ColorContext key={id} colorContext={contextNode} className={`w-2/5`}/>
          ))}
        </NodeTrack>
      </div>
  )
}