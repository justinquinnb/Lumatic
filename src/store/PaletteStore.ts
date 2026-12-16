import {configureStore} from "@reduxjs/toolkit";
import swatchNodesReducer from "./SwatchNodesSlice.ts";
import variableNodesReducer from "./VariableNodesSlice.ts";
import contextNodesReducer from "./ContextNodesSlice.ts";

import { useDispatch, useSelector } from 'react-redux'

export const paletteStore = configureStore({
  reducer: {
    swatchNodes: swatchNodesReducer,
    variableNodes: variableNodesReducer,
    contextNodes: contextNodesReducer
  },
});

export type RootState = ReturnType<typeof paletteStore.getState>;
export type AppDispatch = typeof paletteStore.dispatch;

export const getSwatches = (state: RootState) => state.swatchNodes;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()