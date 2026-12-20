import React from 'react'
import Main from '@/components/stats/Main'
import FoodChart from '@/components/stats/FoodChart'
import MoneyChart from '@/components/stats/MoneyChart'

const Stats = () => {
  return (
    <div className="flex flex-col gap-10 max-w-300 p-5 mx-auto">
      <h1 className="text-3xl text-center font-bold">Stats</h1>
      <Main />
      <FoodChart />
      <MoneyChart />
    </div>
  )
}

export default Stats