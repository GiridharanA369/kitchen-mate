import React from 'react'
import { Badge } from '../ui/badge'

const GoodStatus = () => {
  return (
    <Badge className="absolute top-3 left-3 p-3 text-sm bg-emerald-600">Safe</Badge>
  )
}

const BadStatus = () => {
  return (
    <Badge className="absolute top-3 left-3 p-3 text-sm bg-red-600">Expiring Soon</Badge>
  )
}

const AvgStatus = () => {
  return (
    <Badge className="absolute top-3 left-3 p-3 text-sm bg-yellow-600">Use Soon</Badge>
  )
}

const WasteStatus = () => {
  return (
    <Badge className="absolute top-3 left-3 p-3 text-sm">Expired</Badge>
  )
}

const Status = ({ status }) => {
  if (status == "Expiring Soon")
    return <BadStatus />
  else if (status == "Use Soon")
    return <AvgStatus />
  else if (status == "Safe")
    return <GoodStatus />
  else
    return <WasteStatus />
}

export default Status 