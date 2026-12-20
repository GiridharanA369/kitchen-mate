import React from 'react'
import Header from './components/base/Header'
import KitchenMate from './pages/KitchenMate'
import FoodPage from './components/kitchenmate/FoodPage'
import { Routes, Route } from 'react-router-dom'
import Stats from './pages/Stats'

const App = () => {
  return (
    <div className='pb-10'>
      <Header />

      <Routes>
        <Route path='/' element={<KitchenMate />} />
        <Route path="/food/:id" element={<FoodPage />} />
        <Route path='/stats' element={<Stats />} />
      </Routes>
    </div>
  )
}

export default App