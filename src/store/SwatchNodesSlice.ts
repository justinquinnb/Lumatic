import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type SwatchNode from "../types/SwatchNode";
import type HSLColor from "@/types/HSLColor";
import {getRandomColor} from "@/utils/color.ts";

export type SwatchNodesState = Record<string, SwatchNode>;

const initialState: SwatchNodesState = {
  "0": {id: "0", name: "White", color: {hue: 0, saturation: 0, lightness: 100}},
  "1": {id: "1", name: "Black", color: {hue: 0, saturation: 0, lightness: 0}},
};

export const swatchNodesSlice = createSlice({
  name: "swatches",
  initialState,
  reducers: {
    addSwatch(state, action: PayloadAction<SwatchNode>) {
      state[action.payload.id] = action.payload;
    },
    removeSwatch(state, action: PayloadAction<string>) {
      delete state[action.payload];
    },
    editColorName(state, action: PayloadAction<{ id: string; name: string }>) {
      const swatchNode = state[action.payload.id];
      if (swatchNode) {
        swatchNode.name = action.payload.name;
      }
    },
    editColor(state, action: PayloadAction<{ id: string; color: HSLColor }>) {
      const swatchNode = state[action.payload.id];
      if (swatchNode) {
        swatchNode.color = action.payload.color;
      }
    },
    createNewSwatch(state) {
      const newUUID = crypto.randomUUID();
      const newSwatch: SwatchNode = {
        id: newUUID,
        name: `Color ${Object.keys(state).length + 1}`,
        color: getRandomColor()
      };
      state[newSwatch.id] = newSwatch;
    }
  }
});

export default swatchNodesSlice.reducer;
export const {
  addSwatch,
  removeSwatch,
  editColorName,
  editColor,
  createNewSwatch
} = swatchNodesSlice.actions;
