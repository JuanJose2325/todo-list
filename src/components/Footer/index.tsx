import { useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'
import { newItemModal, configModal, sessionModal } from '../../Store/sliceModals'
import { sessions, switchSession } from '../../Store/sliceSessions'

import { Container, Session, NewItem, Side, Overlay, SessionsMenu, SessionButton } from './styles'

import { BsGear, BsArrowLeftRight } from 'react-icons/bs'
import { FaPlus, FaRegEdit } from 'react-icons/fa'

export const Footer = () => {
  const { sessions: list, currentId } = useSelector(sessions)

  const [menuOpen, setMenuOpen] = useState(false)

  const dispatch = useDispatch()

  const current = list.find(session => session.id === currentId) ?? list[0]

  const openNewItemModal = () => {
    dispatch(newItemModal())
  }

  const openConfigModal = () => {
    dispatch(configModal())
  }

  const openNewSessionModal = () => {
    setMenuOpen(false)
    dispatch(sessionModal({ mode: 'add' }))
  }

  const openRenameSessionModal = () => {
    dispatch(sessionModal({ mode: 'rename', id: current.id, name: current.name }))
  }

  // each session has its own theme, so changing it starts the app again
  const goToSession = (id: string) => {
    setMenuOpen(false)
    if (id === currentId) return

    dispatch(switchSession(id))
    window.location.reload()
  }

  // one session: add another. two: swap between them. more: pick from the menu
  const handleSessionsButton = () => {
    if (list.length === 1) return openNewSessionModal()

    if (list.length === 2) {
      const other = list.find(session => session.id !== currentId)
      if (other) goToSession(other.id)
      return
    }

    setMenuOpen(!menuOpen)
  }

  const sessionsButtonTitle = list.length === 1
    ? 'new session'
    : list.length === 2 ? 'change session' : 'sessions'

  return (
    <Container>
      <Session>
        <p title={current.name}>{current.name}</p>
        <button onClick={openRenameSessionModal} title='rename session'>
          <FaRegEdit size={18} />
        </button>
      </Session>

      <NewItem onClick={openNewItemModal}>
        <p>new item</p>
      </NewItem>

      <Side>
        <button onClick={openConfigModal} title='theme config'>
          <BsGear size={26} />
        </button>
        <button onClick={handleSessionsButton} title={sessionsButtonTitle}>
          {list.length === 1 ? <FaPlus size={22} /> : <BsArrowLeftRight size={22} />}
        </button>
        {
          // with two sessions the button only swaps, so adding a third one
          // needs its own button (with three or more it lives in the menu)
          list.length === 2 &&
          <button onClick={openNewSessionModal} title='new session'>
            <FaPlus size={22} />
          </button>
        }
      </Side>

      {
        menuOpen &&
        <>
          <Overlay onClick={() => setMenuOpen(false)} />
          <SessionsMenu>
            <header>
              <h1>sessions</h1>
              <button onClick={openNewSessionModal} title='new session'>
                <FaPlus size={18} />
              </button>
            </header>
            <ul>
              {
                list.map(session =>
                  <li key={session.id}>
                    <SessionButton
                      $current={session.id === currentId}
                      onClick={() => goToSession(session.id)}
                    >
                      {session.name}
                    </SessionButton>
                  </li>
                )
              }
            </ul>
            <footer />
          </SessionsMenu>
        </>
      }
    </Container >
  )
}
