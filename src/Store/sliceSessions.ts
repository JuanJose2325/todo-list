import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '.'
import * as storage from './storage'

interface State {
  sessions: { id: string, name: string }[]
  currentId: string
}

const initialState: State = {
  sessions: storage.sessionList(),
  currentId: storage.currentSessionId()
}

const slice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {
    addSession: (state, { payload }) => {
      const session = storage.addSession(payload)
      state.sessions.push({ id: session.id, name: session.name })
      state.currentId = session.id
    },
    renameSession: (state, { payload }) => {
      storage.renameSession(payload.id, payload.name)
      const session = state.sessions.find(session => session.id === payload.id)
      if (session) session.name = payload.name
    },
    switchSession: (state, { payload }) => {
      storage.switchSession(payload)
      state.currentId = payload
    }
  }
})

export const { addSession, renameSession, switchSession } = slice.actions

export const sessions = ({ sessions }: RootState) => sessions

export default slice.reducer
