import {
  Editable,
  EditableArea,
  EditableCancelTrigger,
  EditableContext,
  EditableControl,
  EditableEditTrigger,
  EditableInput,
  EditablePreview,
  EditableSubmitTrigger
} from "@/components/ui/editable.tsx";
import {CheckIcon, PencilIcon, TrashIcon, XIcon} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import type ThemeBuilderNode from "@/types/ThemeBuilderNode.ts";
import {useAppDispatch} from "@/store/LumaticaStore.ts";
import type {PayloadAction} from "@reduxjs/toolkit";
import {Input} from "@/components/ui/input.tsx";

export default function NodeMetadataEditor({node, onEditNameAction, removeAction}: {
  node: ThemeBuilderNode,
  onEditNameAction: (subject: ThemeBuilderNode) => PayloadAction<{ id: string; name: string }>,
  removeAction: (id: string) => PayloadAction<string>
}) {
  const dispatch = useAppDispatch();

  return (
      <div className={`flex flex-row gap-2`}>
        <Editable activationMode={"click"} value={node.name}
                  onValueChange={(details) => dispatch(onEditNameAction({
                    id: node.id,
                    name: details.value,
                  }))}>
          <EditableArea>
            <EditableInput asChild>
              <Input/>
            </EditableInput>
            <EditablePreview className={`font-medium`}/>
          </EditableArea>
          <EditableControl>
            <EditableContext>
              {(editable) =>
                  editable.editing ? (
                      <>
                        <EditableCancelTrigger asChild>
                          <Button aria-label="Cancel" size="icon-md" variant="ghost">
                            <XIcon aria-hidden={true}/>
                          </Button>
                        </EditableCancelTrigger>
                        <EditableSubmitTrigger asChild>
                          <Button aria-label="Save" size="icon-md" variant="ghost">
                            <CheckIcon aria-hidden={true}/>
                          </Button>
                        </EditableSubmitTrigger>
                      </>
                  ) : (
                      <EditableEditTrigger asChild>
                        <Button aria-label="Edit" size="icon-md" variant="ghost">
                          <PencilIcon aria-hidden={true} />
                        </Button>
                      </EditableEditTrigger>
                  )
              }
            </EditableContext>
          </EditableControl>
        </Editable>
        <Button variant={"destructive"} className={`px-0 w-8`} onClick={() => dispatch(removeAction(node.id))}>
          <TrashIcon aria-hidden={true} />
        </Button>
      </div>
  )
}