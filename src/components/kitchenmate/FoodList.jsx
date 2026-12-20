import React from 'react'
import FoodItem from './FoodItem'

const FoodList = ({ setFoodList, foodList }) => {  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 w-[90%] mx-auto">
      {
        foodList.map(food => (
          <FoodItem key={food.id} food={food} setFoodList={setFoodList} />
        ))
      }
    </div>
  )
}

export default FoodList