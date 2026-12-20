import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { format, parseISO } from 'date-fns';
import { Button } from '../ui/button.jsx'
import { getStatus, getDaysLeft } from '@/utils/tools.js'
import { getDB, removeDB, updateDB } from '@/utils/db.js';

const FoodPage = () => {
    const { id } = useParams()
    const data = getDB("km_pantry")
    const food = data.filter(item => item.id == id)[0]
    const status = getStatus(food.date)
    const daysLeft = getDaysLeft(food.date)
    const navigate = useNavigate()

    const removeItem = () => {
        if (status != "Expired") {
            updateDB(food)
        }

        removeDB(id)
        navigate("/")
    }

    return (
        <div className="max-w-200 mx-auto p-5 flex flex-col gap-4">
            <h1 className="text-3xl font-bold">{ food.name }</h1>

            <img src={food.image} alt="image" className="w-full h-100 object-cover rounded-md" />

            <div className="flex flex-col gap-3">
                <div>
                    <h2 className="text-2xl font-bold">Food Name: </h2>
                    <p className="text-lg">{ food.name }</p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold">Category: </h2>
                    <p className="text-lg">{ food.category }</p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold">Quantity: </h2>
                    <p className="text-lg">{ food.qty } { food.unit }</p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold">Price: </h2>
                    <p className="text-lg">$ { food.price }</p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold">Expiry Date: </h2>
                    <p className="text-lg">{ format(parseISO(food.date), "dd MMM yyyy") }</p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold">Days to Expire: </h2>
                    <p className="text-lg">{ (daysLeft < 0) ? "Expired" : (daysLeft == 0) ? "One Day Left" : `${daysLeft} Days Left` }</p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold">Status: </h2>
                    <p className="text-lg">{ status }</p>
                </div>

                <Button
                    className={status != "Expired" ? "bg-blue-600" : "bg-red-600"}
                    onClick={removeItem}
                >
                    {status != "Expired" ? "Use It" : "Remove"}
                </Button>
            </div>
        </div>
    )
}

export default FoodPage