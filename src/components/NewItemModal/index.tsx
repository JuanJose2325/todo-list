import { useState } from 'react'

import { useDispatch } from 'react-redux'
import { addNewItem, importItems } from '../../Store/sliceLists'
import { newItemModal } from '../../Store/sliceModals'

import { parseTasksJson } from '../../jsonTasks'
import { promptTemplate } from '../../promptTemplate'
import { copyToClipboard } from '../../clipboard'

import { Container, Box, Body, Buttons, Error, IconButton } from './styles'
import { FaArrowLeft, FaPlus, FaRegCopy } from 'react-icons/fa'

export const NewItemModal = () => {
  const buttons = ['todo', 'doing', 'done']

  const [view, setView] = useState<'item' | 'json'>('item')
  const [value, setValue] = useState('')
  const [json, setJson] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const dispatch = useDispatch()

  const closeNewItemModal = () => {
    dispatch(newItemModal())
  }

  const handleNewItem = (e: any) => {
    setValue(e.target.value)
  }

  const addNewItemFunction = (index: number) => {
    if (value) {
      dispatch(addNewItem({ value, index }))
      closeNewItemModal()
    }
  }

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      addNewItemFunction(0)
    }
  }

  const handleJson = (e: any) => {
    setJson(e.target.value)
    setError('')
  }

  const importJson = () => {
    try {
      dispatch(importItems({ lists: parseTasksJson(json) }))
      closeNewItemModal()
    } catch (e: any) {
      setError(e.message)
    }
  }

  const copyPrompt = async () => {
    if (await copyToClipboard(promptTemplate)) {
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    }
  }

  if (view === 'json') {
    return (
      <Container>
        <Box>
          <header>
            <button onClick={() => setView('item')} title='back to new item'>
              <FaArrowLeft size={20} />
            </button>
            <h1>add from json</h1>
            <IconButton onClick={copyPrompt} title='copy the prompt'>
              <FaRegCopy size={20} />
            </IconButton>
          </header>
          <Body>
            <span>{copied ? 'prompt copied to the clipboard!' : 'paste here the json with your tasks'}</span>
            <textarea autoFocus value={json} onChange={handleJson} spellCheck={false} />
            {error && <Error>{error}</Error>}
          </Body>
          <Buttons $single>
            <button onClick={importJson}>
              add
            </button>
          </Buttons>
          <footer />
        </Box>
      </Container>
    )
  }

  return (
    <Container>
      <Box>
        <header>
          <button onClick={closeNewItemModal} title='back'>
            <FaArrowLeft size={20} />
          </button>
          <h1>add a new item</h1>
          <IconButton onClick={() => setView('json')} title='add tasks from json'>
            <FaPlus size={20} />
          </IconButton>
        </header>
        <Body className='mt-10 mb-6 px-4'>
          <input onKeyDown={handleKeyDown} autoFocus type="text" value={value} onChange={handleNewItem} />
        </Body>
        <Buttons>
          {
            buttons.map((button, index) =>
              <button key={index} onClick={() => addNewItemFunction(index)}>
                {button}
              </button>
            )
          }
        </Buttons>
        <footer />
      </Box>
    </Container>
  )
}
