import { configureStore } from "@reduxjs/toolkit";
import listsReducer from './sliceLists'
import configReducer from './sliceConfig'
import modalsReducer from './sliceModals'
import sessionsReducer from './sliceSessions'

const store = configureStore({
  reducer: {
    lists: listsReducer,
    config: configReducer,
    modals: modalsReducer,
    sessions: sessionsReducer
  }
})

export default store

export type RootState = ReturnType<typeof store.getState>