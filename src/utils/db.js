import { format } from "date-fns"
import { nanoid } from "nanoid"
import { INITIAL_PANTRY, INITIAL_STATS } from "@/assets/assets.js"
import { toKilogram } from "./tools.js"

const getDB = (name) => {
    const data = JSON.parse(localStorage.getItem(name) || "[]")
    return data
}

const setDB = (name, item) => {
    const data = getDB(name)
    const newData = [...data, { ...item, id: nanoid() }]
    localStorage.setItem(name, JSON.stringify(newData))
    return getDB(name)
}

const updateDB = (item) => {
    const stats = getDB("km_stats")
    let newItem = {
        date: format(new Date(), "dd MMM yy"),
        qty: toKilogram(Number(item.qty), item.unit),
        money: Number(item.price)
    }
    stats.qty += toKilogram(Number(item.qty), item.unit)
    stats.money += Number(item.price)
    stats.data = [...stats.data, newItem]

    localStorage.setItem("km_stats", JSON.stringify(stats))
}

const removeDB = (id) => {
    const data = getDB("km_pantry")
    const newData = data.filter(item => item.id != id)
    localStorage.setItem("km_pantry", JSON.stringify(newData))
    return getDB("km_pantry")
}

const setupDB = () => {
    const km_pantry = getDB("km_pantry")
    const km_stats = getDB("km_stats")

    if (km_pantry.length <= 0)
        localStorage.setItem("km_pantry", JSON.stringify(INITIAL_PANTRY))
    if (km_stats.length <= 0)
        localStorage.setItem("km_stats", JSON.stringify(INITIAL_STATS))
}

setupDB()

export { getDB, setDB, updateDB, removeDB } 