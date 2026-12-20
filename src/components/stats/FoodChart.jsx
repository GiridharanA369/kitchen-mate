import { getDB } from '@/utils/db'
import React from 'react'
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Label } from 'recharts'

const FoodChart = () => {
    const data = getDB("km_stats").data.map(({ date, qty }) => ({ date, qty }))
    
    return (
        <div>
            <h1 className="sm:text-3xl text-2xl font-bold mb-5 text-center">Food Saved Chart</h1>
            
            <LineChart
                style={{ width: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                responsive
                data={data}
                margin={{
                    top: 10,
                    right: 10,
                    left: 20,
                    bottom: 30,
                }}
            >
                <CartesianGrid />

                <XAxis dataKey="date" tickMargin={10}>
                    <Label
                        value="Date"
                        position={"bottom"}
                        offset={10}
                        style={{ fontSize: "1.1em", fontWeight: "600" }}
                    />
                </XAxis>
                <YAxis dataKey="qty" unit="kg" domain={[0, "auto"]} tickMargin={10}>
                    <Label
                        value="Food Saved (kg)"
                        position={"left"}
                        angle={-90}
                        dy={-70}
                        style={{ fontSize: "1.1em", fontWeight: "600" }}
                    />
                </YAxis>

                <Tooltip
                    formatter={(value, name) => {
                        if (name === 'date') return [`${value}`, 'Date']
                        if (name === 'qty') return [`${value} kg`, 'Food Rescued']
                        return [value, name]
                    }}
                />

                <Line dataKey="date" />
                <Line
                    dataKey="qty"
                    dot={{ r: 4.5 }}
                    strokeWidth={3} 
                    stroke='oklch(59.6% 0.145 163.225)'
                />
            </LineChart>
        </div>
    )
}

export default FoodChart