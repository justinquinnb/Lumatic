import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {ColorFormat} from "@colordx/core";

export type ViewSettingsState = {
  paletteTheme: "light" | "dark",
  showColorNames: boolean,
  colorImportExportFormat: ColorFormat,
  selectedView: "graph" | "spatial"
}

const initialState: ViewSettingsState = {
  paletteTheme: "light",
  showColorNames: true,
  colorImportExportFormat: "oklch",
  selectedView: "graph"
};

export const viewSettingsSlice = createSlice({
  name: "viewSettings",
  initialState,
  reducers: {
    setPaletteTheme(state, action: PayloadAction<"light" | "dark">) {
      state.paletteTheme = action.payload;
    },
    setShowColorNames(state, action: PayloadAction<boolean>) {
      state.showColorNames = action.payload;
    },
    setColorImportExportFormat(state, action: PayloadAction<"hex" | "hsl" | "rgb">) {
      state.colorImportExportFormat = action.payload;
    },
    setSelectedView(state, action: PayloadAction<"graph" | "spatial">) {
      state.selectedView = action.payload;
    },
  }
});

export default viewSettingsSlice.reducer;
export const {
  setPaletteTheme,
  setShowColorNames,
  setColorImportExportFormat,
  setSelectedView
} = viewSettingsSlice.actions;
