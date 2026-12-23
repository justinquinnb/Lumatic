import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type SwitchNode from "@/types/SwitchNode.ts";

export type SwitchNodesState = Record<string, SwitchNode>;

const initialState: SwitchNodesState = {
  "0": {id: "0", name: "Background", lightColorId: "0", darkColorId: "1"},
  "1": {id: "1", name: "Foreground", lightColorId: "1", darkColorId: "0"}
};

export const switchNodesSlice = createSlice({
  name: "switches",
  initialState,
  reducers: {
    addSwitch(state, action: PayloadAction<SwitchNode>) {
      state[action.payload.id] = action.payload;
    },
    removeSwitch(state, action: PayloadAction<string>) {
      delete state[action.payload];
    },
    editSwitchName(state, action: PayloadAction<{ id: string; name: string }>) {
      const switchNode = state[action.payload.id];
      if (switchNode) {
        switchNode.name = action.payload.name;
      }
    },
    editLightColorId(state, action: PayloadAction<{ id: string; lightColorId: string }>) {
      const switchNode = state[action.payload.id];
      if (switchNode) {
        switchNode.lightColorId = action.payload.lightColorId;
      }
    },
    editDarkColorId(state, action: PayloadAction<{ id: string; darkColorId: string }>) {
      const switchNode = state[action.payload.id];
      if (switchNode) {
        switchNode.darkColorId = action.payload.darkColorId;
      }
    },
    createNewSwitch(state, action: PayloadAction<{ name?: string, lightColorId: string; darkColorId: string }>) {
      const newUUID = crypto.randomUUID();
      const newSwitch: SwitchNode = {
        id: newUUID,
        name: (action.payload.name) ? action.payload.name : `Switch ${Object.keys(state).length + 1}`,
        lightColorId: action.payload.lightColorId,
        darkColorId: action.payload.darkColorId,
      };
      state[newSwitch.id] = newSwitch
    }
  }
});

export default switchNodesSlice.reducer;
export const {
  addSwitch,
  editSwitchName,
  removeSwitch,
  editLightColorId,
  editDarkColorId,
  createNewSwitch
} = switchNodesSlice.actions;
