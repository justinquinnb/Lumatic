import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type SwatchNode from "../types/SwatchNode.ts";
import {type OklchColor, random} from "@colordx/core";

export type SwatchNodesState = Record<string, SwatchNode>;

const initialState: SwatchNodesState = {
  "0": {id: "0", name: "White", color: {l: 1, c: 0, h: 0, alpha: 1}},
  "1": {id: "1", name: "Black", color: {l: 0, c: 0, h: 0, alpha: 1}},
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
    editColor(state, action: PayloadAction<{ id: string; color: OklchColor }>) {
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
        color: random().toOklch()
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
