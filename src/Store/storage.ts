// Everything the app saves lives here, grouped by session: each session has
// its own lists and its own theme, and only one is active at a time.

import { idGenerator } from '../idGenerator'

export interface Subtask {
  id: string
  content: string
  done: boolean
}

export interface ListItem {
  id: string
  content: string
  subtasks: Subtask[]
}

export interface Lists {
  title: string
  items: ListItem[]
}

export interface Config {
  background1: string
  background2: string
  glassColor: string
  opacity: string
  color: string
}

export interface Session {
  id: string
  name: string
  lists: Lists[]
  config: Config
}

interface Store {
  sessions: Session[]
  currentId: string
}

const SESSIONS_KEY = '@sessions'
// keys used before sessions existed, kept as they were as a backup
const LISTS_KEY = '@lists'
const CONFIG_KEY = '@config'

export const defaultConfig = (): Config => ({
  background1: '#00c8ff',
  background2: '#b300ff',
  glassColor: '#000000',
  opacity: '40',
  color: '#ffffff'
})

export const defaultLists = (): Lists[] => ([
  { title: 'todo', items: [] },
  { title: 'doing', items: [] },
  { title: 'done', items: [] }
])

// old data may not have subtasks, or subtasks without "done"
const normalizeLists = (lists: any): Lists[] => {
  if (!Array.isArray(lists) || !lists.length) return defaultLists()

  return lists.map((list: any, index: number) => ({
    title: list?.title ?? defaultLists()[index]?.title ?? 'list',
    items: Array.isArray(list?.items) ? list.items.map((item: any) => ({
      id: item?.id ?? idGenerator(),
      content: String(item?.content ?? ''),
      subtasks: Array.isArray(item?.subtasks) ? item.subtasks.map((subtask: any) => ({
        id: subtask?.id ?? idGenerator(),
        content: String(subtask?.content ?? ''),
        done: !!subtask?.done
      })) : []
    })) : []
  }))
}

const newSession = (name: string, lists?: Lists[], config?: Config): Session => ({
  id: idGenerator(),
  name,
  lists: lists ?? defaultLists(),
  config: config ?? defaultConfig()
})

// data saved before sessions existed becomes the first session
const migrate = (): Store => {
  let lists: Lists[] | undefined
  let config: Config | undefined

  try {
    const savedLists = localStorage.getItem(LISTS_KEY)
    if (savedLists) lists = normalizeLists(JSON.parse(savedLists).lists)
  } catch {
    lists = undefined
  }

  try {
    const savedConfig = localStorage.getItem(CONFIG_KEY)
    if (savedConfig) config = { ...defaultConfig(), ...JSON.parse(savedConfig) }
  } catch {
    config = undefined
  }

  const session = newSession('my tasks', lists, config)
  return { sessions: [session], currentId: session.id }
}

const load = (): Store => {
  try {
    const saved = localStorage.getItem(SESSIONS_KEY)

    if (saved) {
      const parsed = JSON.parse(saved)
      const sessions: Session[] = (parsed?.sessions ?? [])
        .filter((session: any) => session && typeof session === 'object')
        .map((session: any) => ({
          id: session.id ?? idGenerator(),
          name: session.name ?? 'my tasks',
          lists: normalizeLists(session.lists),
          config: { ...defaultConfig(), ...session.config }
        }))

      if (sessions.length) {
        const currentId = sessions.some(session => session.id === parsed.currentId)
          ? parsed.currentId
          : sessions[0].id

        return { sessions, currentId }
      }
    }
  } catch {
    // falls back to migrating / starting fresh
  }

  return migrate()
}

const store: Store = load()

const persist = () => {
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(store))
}

persist()

export const currentSession = (): Session =>
  store.sessions.find(session => session.id === store.currentId) ?? store.sessions[0]

export const sessionList = () => store.sessions.map(({ id, name }) => ({ id, name }))

export const currentSessionId = () => currentSession().id

// the state given by a reducer is a draft, so it's copied before being kept
export const saveLists = (lists: Lists[]) => {
  currentSession().lists = JSON.parse(JSON.stringify(lists))
  persist()
}

export const saveConfig = (config: Config) => {
  currentSession().config = { ...config }
  persist()
}

export const addSession = (name: string): Session => {
  const session = newSession(name)
  store.sessions.push(session)
  store.currentId = session.id
  persist()
  return session
}

export const renameSession = (id: string, name: string) => {
  const session = store.sessions.find(session => session.id === id)
  if (session) session.name = name
  persist()
}

export const switchSession = (id: string) => {
  if (store.sessions.some(session => session.id === id)) store.currentId = id
  persist()
}
