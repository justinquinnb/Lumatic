import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";
import type {ReactNode} from "react";
import type {PayloadAction} from "@reduxjs/toolkit";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import NodeMetadataEditor from "@/components/NodeMetadataEditor.tsx";
import {useAppSelector} from "@/store/LumaticStore.ts";

export default function NodeCard({
                                   node,
                                   children,
                                   popoverContent,
                                   onEditName,
                                   onRemove,
                                   className,
                                   popoverDefaultOpen = false
                                 }: {
  node: ThemeBuilderNode,
  children: ReactNode,
  popoverContent: ReactNode,
  onEditName: (subject: ThemeBuilderNode) => PayloadAction<{ id: string; name: string }>,
  onRemove: (id: string) => PayloadAction<string>,
  popoverDefaultOpen?: boolean
  className?: string
}) {
  const showNodeNames = useAppSelector(state => state.viewSettings.showNodeNames);

  return (
      <Card className={`${className} gap-0 p-0 relative`}>
        { showNodeNames ?
            <CardHeader className={`my-2`}>
              <CardTitle className={`text-sm text-center line-clamp-2`}>{node.name}</CardTitle>
            </CardHeader>
            : null
        }
        <CardContent className={`p-0`}>
          <Popover defaultOpen={popoverDefaultOpen}>
            <PopoverTrigger className={`w-full outline-1 cursor-pointer flex`} aria-label={"Edit node"}>
              {children}
            </PopoverTrigger>
            <PopoverContent side={"right"} sideOffset={8}>
              <NodeMetadataEditor node={node} onEditName={onEditName} onRemove={onRemove}/>
              {popoverContent}
            </PopoverContent>
          </Popover>
        </CardContent>
      </Card>
  )
}

