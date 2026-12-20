import { getDB } from '@/utils/db'
import React from 'react'
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Label } from 'recharts'

const MoneyChart = () => {
    const data = getDB("km_stats").data.map(({ date, money }) => ({ date, money }))
    
    return (
        <div>
            <h1 className="sm:text-3xl text-2xl font-bold mb-5 text-center">Money Saved Chart</h1>
            <LineChart
                style={{ width: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                responsive
                data={data}
                margin={{
                    top: 10,
                    right: 10,
                    left: 30,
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
                <YAxis dataKey="money" unit="kg" domain={[0, "auto"]} tickMargin={10}>
                    <Label
                        value="Money Saved ($)"
                        position={"left"}
                        angle={-90}
                        dy={-70}
                        offset={15}
                        style={{ fontSize: "1.1em", fontWeight: "600" }}
                    />
                </YAxis>

                <Tooltip
                    formatter={(value, name) => {
                        if (name === 'date') return [`${value}`, 'Date']
                        if (name === 'money') return [`${value} $`, 'Money Saved']
                        return [value, name]
                    }}
                />

                <Line dataKey="date" />
                <Line
                    dataKey="money"
                    dot={{ r: 4.5 }}
                    stroke='oklch(58.8% 0.158 241.966)'
                    strokeWidth={3} 
                />
            </LineChart>
        </div>
    )
}

export default MoneyChart