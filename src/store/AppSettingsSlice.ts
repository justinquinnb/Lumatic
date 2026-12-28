import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {SupportedColorFormat} from "@/utils/color-format.ts";
import type {ContrastStandard} from "@/types/a11y.ts";

export type AppSettingsState = {
  paletteTheme: "light" | "dark",
  appTheme: "light" | "dark" | "system",
  showNodeNames: boolean,
  preferredColorFormat: SupportedColorFormat,
  selectedView: "graph" | "spatial",
  testedStandards: ContrastStandard[]
}

const initialState: AppSettingsState = {
  paletteTheme: "light",
  appTheme: "system",
  showNodeNames: true,
  preferredColorFormat: "oklch",
  selectedView: "graph",
  testedStandards: ["WCAG 2.x AAA"]
};

export const appSettingsSlice = createSlice({
  name: "appSettings",
  initialState,
  reducers: {
    setPaletteTheme(state, action: PayloadAction<"light" | "dark">) {
      state.paletteTheme = action.payload;
    },
    setAppTheme(state, action: PayloadAction<"light" | "dark" | "system">) {
      state.appTheme = action.payload;
    },
    setShowNodeNames(state, action: PayloadAction<boolean>) {
      state.showNodeNames = action.payload;
    },
    setPreferredColorFormat(state, action: PayloadAction<SupportedColorFormat>) {
      state.preferredColorFormat = action.payload;
    },
    setSelectedView(state, action: PayloadAction<"graph" | "spatial">) {
      state.selectedView = action.payload;
    },
    setAppSettingsState(state, action: PayloadAction<AppSettingsState>) {
      Object.assign(state, action.payload);
    },
    addTestedStandard(state, action: PayloadAction<ContrastStandard>) {
      if (!state.testedStandards.includes(action.payload)) {
        state.testedStandards.push(action.payload);
      }
    },
    removeTestedStandard(state, action: PayloadAction<ContrastStandard>) {
      state.testedStandards = state.testedStandards.filter(
          (standard) => standard !== action.payload
      );
    },
    setTestedStandards(state, action: PayloadAction<ContrastStandard[] | null>) {
      state.testedStandards = action.payload ?? [];
    }
  }
});

export default appSettingsSlice.reducer;
export const {
  setPaletteTheme,
  setAppTheme,
  setShowNodeNames,
  setPreferredColorFormat,
  setSelectedView,
  setAppSettingsState,
  addTestedStandard,
  removeTestedStandard,
  setTestedStandards
} = appSettingsSlice.actions;
