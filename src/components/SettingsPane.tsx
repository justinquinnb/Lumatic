import {
  setAppTheme,
  setPaletteTheme,
  setPreferredColorFormat,
  setShowNodeNames,
  setTestedStandards,
  setViewSettingsState
} from "@/store/ViewSettingsSlice.ts";
import {Button} from "@/components/ui/button.tsx";
import {MoonIcon, RotateCcwIcon, SunIcon, SunMoonIcon} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog.tsx";
import {type CSSProperties, type ReactElement, type ReactNode, useRef, useState} from "react";
import {Separator} from "@/components/ui/separator.tsx";
import {SegmentGroup, SegmentGroupItem} from "@/components/ui/segment-group.tsx";
import {useAppDispatch, useAppSelector} from "@/store/LumaticStore.ts";
import {Switch} from "@/components/ui/switch.tsx";
import {Field, FieldDescription, FieldGroup, FieldLabel} from "@/components/ui/field.tsx";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./ui/select";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxGroup,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor
} from "@/components/ui/combobox.tsx";
import {SUPPORTED_COLOR_FORMAT_LABELS, type SupportedColorFormat} from "@/utils/color-format.ts";
import {APCA_STANDARDS, type ContrastStandard, WCAG_STANDARDS} from "@/utils/a11y-standard.ts";

const preferredColorFormatItems: { value: string; label: string }[] = Object.entries(
    SUPPORTED_COLOR_FORMAT_LABELS
).map(([value, label]) => ({value, label}));

const groupedStandards = [
  {
    items: WCAG_STANDARDS,
    value: "WCAG Standards"
  },
  {
    items: APCA_STANDARDS,
    value: "APCA Standards"
  }
];

const appThemeItems: { value: "light" | "dark" | "system"; label: string; icon: ReactNode }[] = [
  {value: "light", label: "Light", icon: <SunIcon/>},
  {value: "dark", label: "Dark", icon: <MoonIcon/>},
  {value: "system", label: "System", icon: <SunMoonIcon/>},
];

export default function SettingsPane({trigger}: { trigger: ReactElement }) {
  const viewSettingsState = useAppSelector(state => state.viewSettings);
  const dispatch = useAppDispatch();
  const a11yStandardAnchor = useComboboxAnchor();

  const snapshotRef = useRef(viewSettingsState);
  const cancelRef = useRef(false);
  const [open, setOpen] = useState(false);

  const handleOpenChange = (goingToOpen: boolean) => {
    if (goingToOpen) {
      setOpen(true);
      cancelRef.current = false;
      snapshotRef.current = viewSettingsState;
    }
  }

  const handleCancel = () => {
    setOpen(false);
    cancelRef.current = true;
  }

  const handleOpenChangeComplete = (goingToOpen: boolean) => {
    if (!goingToOpen && cancelRef.current) {
      dispatch(setViewSettingsState(snapshotRef.current));
    }
  }

  const handleDone = () => {
    setOpen(false);
  }

  const handlePrefColorFormatSelection = (next: string | null) => {
    if (next === null) return;

    let format: SupportedColorFormat = "oklch";
    switch (next) {
      case "hex":
        format = "hex";
        break;
      case "hsl":
        format = "hsl";
        break;
      case "oklab":
        format = "oklab";
        break;
      case "rgb":
        format = "rgb";
        break;
    }
    dispatch(setPreferredColorFormat(format));
  }

  const handleUsedStandardsChange = (next: ContrastStandard[] | null) => {
    dispatch(setTestedStandards(next));
  };

  const handleAppThemeSelection = (next: "light" | "dark" | "system" | null) => {
    if (next === null) return;
    dispatch(setAppTheme(next));
  }

  const selectedAppTheme = appThemeItems.find(
      (item) => item.value === viewSettingsState.appTheme
  );

  return (
      <Dialog open={open} onOpenChange={handleOpenChange}
              onOpenChangeComplete={handleOpenChangeComplete}>
        <DialogTrigger render={trigger} />
        <DialogContent>
          <DialogTitle>
            Settings
          </DialogTitle>
          <div className={`flex flex-col gap-2`}>
            <SettingsGroup title={"Session"} description={"Settings for your current session"}>
              <SettingItem name={"Palette Theme"} description={"Dictates switch node output"}>
                <SegmentGroup aria-label={"Palette theme"} value={viewSettingsState.paletteTheme}
                              onValueChange={(next) => {
                                if (next) dispatch(setPaletteTheme(next))
                              }}>
                  <SegmentGroupItem value={"light"} className={`inline-flex items-center gap-1`}>
                    <SunIcon className={`size-4`}/><span>Light</span>
                  </SegmentGroupItem>
                  <SegmentGroupItem value={"dark"} className={`inline-flex items-center gap-1`}>
                    <MoonIcon className={`size-4`}/><span>Dark</span>
                  </SegmentGroupItem>
                </SegmentGroup>
              </SettingItem>
              <SettingItem name={"Show Node Names"}>
                <Switch checked={viewSettingsState.showNodeNames} onCheckedChange={(checked) => {
                  dispatch(setShowNodeNames(checked))
                }}/>
              </SettingItem>
            </SettingsGroup>
            <SettingsGroup title={"Project"}
                           description={"Persistent, project-specific settings"}>
              <SettingItem name={"Preferred Color Format"}>
                <Select items={preferredColorFormatItems}
                        value={viewSettingsState.preferredColorFormat}
                        onValueChange={handlePrefColorFormatSelection}>
                  <SelectTrigger>
                    <SelectValue/>
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {preferredColorFormatItems.map((item) =>
                          <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                      )}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </SettingItem>
              <SettingItem name={"Accessibility Standards"} orientation={"vertical"}
                           description={"The standards to check contexts against"}>
                <Combobox
                    autoHighlight
                    value={viewSettingsState.testedStandards}
                    items={groupedStandards}
                    multiple
                    onValueChange={handleUsedStandardsChange}
                >
                  <ComboboxChips ref={a11yStandardAnchor} className={`w-full`}>
                    <ComboboxValue>
                      {(values) => (
                          <>
                            {values.map((value: string) => (
                                <ComboboxChip key={value} value={value}>
                                  {value}
                                </ComboboxChip>
                            ))}
                            <ComboboxChipsInput aria-label="Accessibility standards"/>
                          </>
                      )}
                    </ComboboxValue>
                  </ComboboxChips>
                  <ComboboxContent anchor={a11yStandardAnchor}>
                    <ComboboxList>
                      {(group: (typeof groupedStandards)[number], index: number) => (
                          <ComboboxGroup items={group.items} key={group.value}>
                            <ComboboxLabel>{group.value}</ComboboxLabel>
                            <ComboboxCollection>
                              {(item: string) => (
                                  <ComboboxItem key={item} value={item}>
                                    {item}
                                  </ComboboxItem>
                              )}
                            </ComboboxCollection>
                            {index < groupedStandards.length - 1 ? <ComboboxSeparator/> : null}
                          </ComboboxGroup>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </SettingItem>
            </SettingsGroup>
            <SettingsGroup title={"Lumatic"} description={"Persistent, tool-wide settings"}>
              <SettingItem name={"App Theme"}
                           description={"Lumatic's theme. Separate from your palette theme."}>
                <Select items={appThemeItems}
                        value={viewSettingsState.appTheme}
                        onValueChange={handleAppThemeSelection}>
                  <SelectTrigger className={`inline-flex items-center gap-1`}>
                    {
                      selectedAppTheme ?
                          <>{selectedAppTheme.icon} <span>{selectedAppTheme.label}</span></>
                       : null
                    }
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {appThemeItems.map((item) =>
                          <SelectItem key={item.value}
                                      value={item.value}>{item.icon} {item.label}</SelectItem>
                      )}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </SettingItem>
            </SettingsGroup>
          </div>
          <div
              className="flex w-full flex-row items-center justify-between gap-2 text-muted-foreground">
            <div className="flex flex-row items-center gap-1.5">
              <span>A project by</span>
              <a href="https://github.com/justinquinnb"
                 className="inline-flex items-center gap-1.5 underline"
              >
                <img
                    src="https://avatars.githubusercontent.com/u/67286549"
                    alt="Justin Quinn's avatar"
                    className="size-5 shrink-0 rounded-full object-cover"
                />
                <span>Justin Quinn</span>
              </a>
            </div>
            <span>
                <a href="https://github.com/justinquinnb/Lumatic" className="underline">
                  View Source
                </a>{" "}
              on GitHub
              </span>
          </div>
          <DialogFooter>
            <Button onClick={handleCancel} variant={"outline"}>Cancel</Button>
            <Button onClick={handleDone}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
  )
}

function SettingsGroup({
                         title,
                         description,
                         resetToDefault,
                         children
                       }: {
  title: string,
  description: string,
  resetToDefault?: () => void,
  children: ReactNode
}) {

  return (
      <FieldGroup className={"flex flex-col gap-4"}>
        <div>
          <div className={`flex flex-row justify-between`}>
            <span className={`text-lg font-medium`}>{title}</span>
            {resetToDefault ?
                <Button variant={"destructive"} onClick={resetToDefault}>Reset to Default</Button>
                : null}
          </div>
          <span className={`text-muted-foreground text-sm`}>{description}</span>
        </div>
        {children}
        <Separator className={"w-full"}/>
      </FieldGroup>
  )
}

function SettingItem({
                       name,
                       description,
                       resetToDefault,
                       orientation = "horizontal",
                       children
                     }: {
  name: string,
  description?: string,
  resetToDefault?: () => void,
  orientation?: "horizontal" | "vertical",
  children: ReactNode
}) {
  const directionalStyling: CSSProperties = {
    flexDirection: orientation === "horizontal" ? "row" : "column",
    justifyContent: orientation === "horizontal" ? "space-between" : "start",
    alignItems: orientation === "horizontal" ? "center" : "stretch"
  };

  return (
      <Field className={`flex gap-2`} style={directionalStyling}
             orientation={"responsive"}>
        <div className={`flex flex-row gap-2`}>
          <FieldLabel aria-label={name}>{name}</FieldLabel>
          {description ?
              <FieldDescription
                  className={`text-sm text-muted-foreground`}>{description}</FieldDescription>
              : null
          }
        </div>
        <div className={`flex flex-row gap-2`}>
          {children}
          {resetToDefault ?
              <Button variant={"destructive"} onClick={resetToDefault}><RotateCcwIcon/></Button>
              : null}
        </div>
      </Field>
  )
}
