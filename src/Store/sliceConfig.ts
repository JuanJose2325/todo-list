import { createSlice } from "@reduxjs/toolkit";
import { RootState } from ".";
import { currentSession, saveConfig, Config } from "./storage";

type State = Config

// the theme belongs to the active session, so each one keeps its own colors
export const initialState: State = currentSession().config

const slice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    save: (state, { payload }) => {
      state.background1 = payload.background1
      state.background2 = payload.background2
      state.glassColor = payload.glassColor
      state.opacity = payload.opacity
      state.color = payload.color

      saveConfig(state)
    }

  }
})

export const { save } = slice.actions

export const config = ({ config }: RootState) => config

export default slice.reducer
