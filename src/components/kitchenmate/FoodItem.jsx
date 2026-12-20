import React from 'react'
import { Link } from 'react-router-dom'
import Status from './Status'
import { getDaysLeft, getStatus } from '@/utils/tools'
import { Button } from '../ui/button'
import { CheckCircle2 } from 'lucide-react'
import { removeDB, updateDB } from '@/utils/db'
const FoodItem = ({ food, setFoodList }) => {
  const status = getStatus(food.date)
  const daysLeft = getDaysLeft(food.date)

  const handleUpdate = () => {
    let foodItems = removeDB(food.id)
    updateDB(food)
    setFoodList(foodItems)
  }

  return (
    <div className="border rounded-t-md h-80 relative">
      <Link to={`/food/${food.id}`}>
        <div className="h-[60%] rounded-t-md">
          <img className='h-full w-full object-cover rounded-t-md object-center' src={food.image} alt="img" />
        </div>

        <div className="flex flex-col gap-3 justify-between h-[40%] p-3">
          <h1 className="text-2xl font-bold">{ food.name }</h1>
          <p className="font-semibold ">
            { (daysLeft < 0) ? "Expired" : (daysLeft == 0) ? "Expiring Today" : `${daysLeft} Days to Expire` }
          </p>
        </div>

        <Status status={status} />
      </Link>

      {
        status != "Expired" && 
        (
          <Button
            className="absolute bottom-3 right-3 bg-blue-600"
            onClick={handleUpdate}
          >
            <CheckCircle2 />
          </Button>
        )
      }
    </div>
  )
}

export default FoodItem