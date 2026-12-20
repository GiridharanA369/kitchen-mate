import { getDB } from '@/utils/db'
import React from 'react'

const Main = () => {
    const data = getDB("km_stats")

    return (
        <div className='flex flex-col gap-6 text-center text-white sm:flex-row'>
            <div
                className='bg-emerald-600 flex-1 rounded-sm grid place-content-center min-h-35'
            >
                <h1 className="text-4xl font-bold mb-3">Food Saved</h1>
                <p className="text-3xl font-semibold">{ data.qty } kg</p>
            </div>

            <div
                className='bg-sky-600 flex-1 rounded-sm grid place-content-center min-h-35'
            >
                <h1 className="text-4xl font-bold mb-3">Money Saved</h1>
                <p className="text-3xl font-semibold">$ { data.money }</p>
            </div>
        </div>
    )
}

export default Main