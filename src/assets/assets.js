import milk from "./images/milk.jpg"
import yogurt from "./images/yogurt.jpg"
import sandwich from "./images/sandwich.jpg"
import tomato from "./images/tomato.jpg"
import cheese from "./images/cheese.jpg"
import fruits from "./images/fruits.jpg"

const INITIAL_PANTRY = [
  {
    id: 1,
    name: "Organic Whole Milk",
    category: "Dairy",
    qty: "1",
    unit: "pack",
    price: 4,
    date: "2026-12-20",
    image: milk
  },
  {
    id: 2,
    name: "Wheat Sandwich Bread",
    category: "Bakery",
    qty: "500",
    unit: "g",
    price: 3,
    date: "2026-12-24",
    image: sandwich
  },
  {
    id: 3,
    name: "Fresh Tomatoes",
    category: "Produce",
    qty: "1",
    unit: "kg",
    price: 5,
    date: "2026-12-26",
    image: tomato
  },
  {
    id: 4,
    name: "Cheese Block",
    category: "Dairy",
    qty: "250",
    unit: "g",
    price: 6,
    date: "2026-12-22",
    image: cheese
  },
  {
    id: 5,
    name: "Yogurt Tub",
    category: "Dairy",
    qty: "500",
    unit: "g",
    price: 4,
    date: "2026-12-21",
    image: yogurt
  }
]

const INITIAL_STATS = {
  money: 500,
  qty: 10,
  data: [
    { date: "12 Dec 26", qty: 1, money: 50 },
    { date: "13 Dec 26", qty: 2, money: 100 },
    { date: "13 Dec 26", qty: 4, money: 200 },
    { date: "19 Dec 26", qty: 2, money: 100 },
    { date: "20 Dec 26", qty: 1, money: 50 }
  ]
}

export { INITIAL_PANTRY, INITIAL_STATS, fruits }