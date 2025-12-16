import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EVotingPage from './pages/EVoting'
import { VoteConfirmed } from './pages/VoteConfirmed'
import { ToastContainer } from 'react-toastify'

function App() {

  return (
    <>
        <BrowserRouter>
      <ToastContainer/>
          <Routes>
            <Route path='/' element={<EVotingPage />} />
            <Route path='/vote_confirmed' element={<VoteConfirmed />} />
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
