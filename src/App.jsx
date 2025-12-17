import React from 'react'
// import PaginationCom from './components/pagination'
import Scroll from './components/scrol'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <div>
      {/* <PaginationCom /> */}
      <Scroll />
      <Toaster />
    </div>
  )
}

export default App