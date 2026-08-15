import { Board } from './components/Board'
import { NewItemModal } from './components/NewItemModal'
import { NewSubtaskModal } from './components/NewSubtaskModal'
import { EditModal } from './components/EditModal'
import { ConfigModal } from './components/ConfigModal'
import { Footer } from './components/Footer'

import { useSelector } from 'react-redux'
import { modals } from './Store/sliceModals'

import GlobalStyle from './styles/global'

const App = () => {
  const { newItemModal, newSubtaskModal, editModal, configModal } = useSelector(modals)

  return (
    <div className='App'>
      {
        newItemModal ?
          <NewItemModal />
          :
          newSubtaskModal ?
            <NewSubtaskModal />
            :
            editModal ?
              <EditModal />
              :
              configModal ?
                <ConfigModal />
                :
                <>
                  <Board />
                  <Footer />
                </>
      }
      <GlobalStyle />
    </div>
  )
}

export default App
