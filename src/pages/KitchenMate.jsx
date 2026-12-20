import React, { useEffect, useState } from 'react'
import Message from '../components/base/Message'
import Actions from '@/components/kitchenmate/Actions'
import FoodList from '@/components/kitchenmate/FoodList'
import { getDB } from "../utils/db.js"
import { getStatus } from '@/utils/tools.js'

const KitchenMate = () => {
  const initialForm = {
    name: "",
    category: "",
    qty: "",
    unit: "kg",
    price: "",
    date: new Date()
  }
  const [status, setStatus] = useState("All")
  const [formData, setFormData] = useState(initialForm)
  const [image, setImage] = useState("")
  const [foodList, setFoodList] = useState([])
  
  const fetchFoodList = () => {
    const data = getDB("km_pantry")
    const food_items = status == "All" ? data : data.filter(item => status == getStatus(item.date))
    setFoodList(food_items)
  }

  useEffect(() => {
    fetchFoodList()
  }, [status])

  return (
    <div className="flex flex-col gap-10 max-w-350 mx-auto">
      <Actions
        status={status}
        setStatus={setStatus}
        formData={formData}
        setFormData={setFormData}
        image={image}
        setImage={setImage}
        setFoodList={setFoodList}
      />

      {
        foodList.length == 0 ? <Message /> :
        (<FoodList foodList={foodList} setFoodList={setFoodList} />)
      }
    </div>
  )
}

export default KitchenMate