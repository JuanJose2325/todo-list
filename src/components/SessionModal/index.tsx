import { useState } from 'react'

import { useDispatch } from 'react-redux'
import { addSession, renameSession } from '../../Store/sliceSessions'
import { sessionModal, sessionEdit } from '../../Store/sliceModals'

import { Container, Box, Body, Buttons } from './styles'
import { FaArrowLeft, FaPlus, FaRegEdit } from 'react-icons/fa'

export const SessionModal = () => {
  const isRename = sessionEdit.mode === 'rename'

  const [value, setValue] = useState(isRename ? sessionEdit.name : '')

  const dispatch = useDispatch()

  const closeSessionModal = () => {
    dispatch(sessionModal(null))
  }

  const handleValue = (e: any) => {
    setValue(e.target.value)
  }

  const confirm = () => {
    if (!value.trim()) return

    if (isRename) {
      dispatch(renameSession({ id: sessionEdit.id, name: value.trim() }))
      closeSessionModal()
      return
    }

    // a new session brings its own lists and theme, so the app starts over
    dispatch(addSession(value.trim()))
    window.location.reload()
  }

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') confirm()
  }

  return (
    <Container>
      <Box>
        <header>
          <button onClick={closeSessionModal} title='back'>
            <FaArrowLeft size={20} />
          </button>
          <h1>{isRename ? 'rename session' : 'new session'}</h1>
          {isRename ? <FaRegEdit size={22} /> : <FaPlus size={20} />}
        </header>
        <Body>
          <input onKeyDown={handleKeyDown} autoFocus type='text' value={value} onChange={handleValue} />
        </Body>
        <Buttons>
          <button onClick={confirm}>
            {isRename ? 'save' : 'add'}
          </button>
        </Buttons>
        <footer />
      </Box>
    </Container>
  )
}
