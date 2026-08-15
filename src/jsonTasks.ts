// Parses the JSON pasted in the "json" view of the new item modal.
// It's meant to be forgiving: tasks can be plain strings or objects, the list
// keys accept a few aliases, and anything empty is ignored.

export interface ParsedSubtask {
  content: string
  done: boolean
}

export interface ParsedItem {
  content: string
  subtasks: ParsedSubtask[]
}

export interface ParsedList {
  index: number
  items: ParsedItem[]
}

// list index -> accepted keys
const listKeys: string[][] = [
  ['todo', 'to-do', 'to_do', 'pendiente', 'pendientes', 'por hacer', 'porhacer'],
  ['doing', 'in progress', 'inprogress', 'haciendo', 'en curso', 'encurso'],
  ['done', 'completed', 'hecho', 'hechos', 'hecha', 'hechas', 'completado', 'completados']
]

const listIndexOf = (key: string): number =>
  listKeys.findIndex(keys => keys.includes(key.trim().toLowerCase()))

const textOf = (value: any): string => {
  if (typeof value === 'string') return value.trim()

  if (value && typeof value === 'object') {
    const text = value.task ?? value.title ?? value.content ?? value.text ?? value.name
    if (typeof text === 'string') return text.trim()
  }

  return ''
}

const parseSubtasks = (value: any): ParsedSubtask[] => {
  if (!Array.isArray(value)) return []

  return value
    .map(subtask => ({ content: textOf(subtask), done: !!(subtask && subtask.done) }))
    .filter(subtask => subtask.content)
}

const parseItems = (value: any): ParsedItem[] => {
  if (!Array.isArray(value)) return []

  return value
    .map(item => ({
      content: textOf(item),
      subtasks: parseSubtasks(item && (item.subtasks ?? item.subtareas ?? item.children))
    }))
    .filter(item => item.content)
}

export const parseTasksJson = (text: string): ParsedList[] => {
  if (!text.trim()) throw new Error('paste the json first')

  let data: any

  try {
    // a fenced code block is easy to paste by mistake, so it's stripped
    data = JSON.parse(text.trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim())
  } catch {
    throw new Error("that's not valid json")
  }

  // a plain array of tasks goes to the "todo" list
  if (Array.isArray(data)) {
    const items = parseItems(data)
    if (!items.length) throw new Error('no tasks found in the json')
    return [{ index: 0, items }]
  }

  if (!data || typeof data !== 'object') throw new Error('no tasks found in the json')

  const lists: ParsedList[] = []

  Object.keys(data).forEach(key => {
    const index = listIndexOf(key)
    if (index < 0) return

    const items = parseItems(data[key])
    if (items.length) lists.push({ index, items })
  })

  if (!lists.length) throw new Error('no tasks found in the json')

  return lists
}
