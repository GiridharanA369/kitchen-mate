import React, { useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field, FieldSet, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Button } from '../ui/button'
import { Popover, PopoverContent, PopoverTrigger, } from '../ui/popover'
import { format } from 'date-fns'
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { differenceInCalendarDays, parseISO, startOfDay } from 'date-fns';
import { setDB } from '@/utils/db.js'
import { compressImage } from '@/utils/tools'
import { useLocation } from 'react-router-dom'

const FormButton = ({ formData, setFormData, image, setImage, setFoodList }) => {
  const units = ["kg", "mL", "L", "g", "pack"]
  const initialState = { name: "", category: "", qty: "", unit: "", price: "", date: new Date() }
  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)

  const handleFormData = (e) => {
    if (e?.target?.id)
      setFormData({ ...formData, [e.target.id]: e.target.value })
    else
      setFormData({ ...formData, "date": e })
  }

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const smallBase64 = await compressImage(file)
    setImage(smallBase64)
  }
  
  const handleSubmit = (e) => {
    let keys = Object.keys(formData)
    let expDate = formData.date instanceof Date ? formData.date : parseISO(String(formData.date));
    let days = differenceInCalendarDays(startOfDay(expDate), startOfDay(new Date()));

    for (let key of keys) {      
      if (formData[key] == "") {
       return setError(`Enter the ${key}`)
      }
      else if (formData[key] != "")
      {
        setError("")
      }
    }

    if (!Number.isFinite(Number(formData.qty)))
      return setError("Invalid Quantity")
    else
      setError("")

    if (!Number.isFinite(Number(formData.price)))
      return setError("Invalid Price")
    else
      setError("")

    if (days < 0)
      return setError("Invalid Date")
    else
      setError("")

    if (!image)
      return setError("Please pick an valid image")
    else
      setError("")

    let foodItems = setDB("km_pantry", { ...formData, image })
    setFoodList(foodItems)
    handleOpenChange(false)    
  }
  
  const handleOpenChange = (isOpen) => {
    setOpen(isOpen)

    if (isOpen)
    {
      setFormData(initialState)
      setImage("")
      setError("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button>Add New Item</Button>} />

      <DialogContent>
        <DialogTitle className="text-xl font-semibold">Add New Item</DialogTitle>

        <FieldSet>
          <Field>
            <FieldLabel htmlFor="name">Name</FieldLabel>

            <Input
              id="name"
              placeholder="Name of the Food Item"
              value={formData.name}
              onChange={handleFormData}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="category">Category</FieldLabel>

            <Input
              id="category"
              placeholder="Category of the Food Item"
              value={formData.category}
              onChange={handleFormData}
            />
          </Field>

          <div className="flex gap-2">
            <Field className="w-[70%]">
              <FieldLabel htmlFor="qty">Quantity</FieldLabel>

              <Input
                id="qty"
                placeholder="Quantity of the Food Item"
                value={formData.qty}
                onChange={handleFormData}
              />
            </Field>

            <Field className="w-[30%]">
              <FieldLabel htmlFor="unit">Unit</FieldLabel>

              <Combobox
                items={units}
                value={formData.unit}
                onValueChange={newValue => setFormData({ ...formData, "unit": newValue })}
              >
                <ComboboxInput placeholder="Unit" readOnly />
                <ComboboxContent>
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          </div>

          <Field>
            <FieldLabel htmlFor="price">Price</FieldLabel>

            <Input
              id="price"
              placeholder="Price of the Food Item"
              value={formData.price}
              onChange={handleFormData}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="date">Expiry Date</FieldLabel>

            <Popover>
              <PopoverTrigger render={<Button variant="outline" id="date" className="justify-start font-normal">{formData.date ? format(formData.date, "PPP") : <span>Pick a date</span>}</Button>} />
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={handleFormData}
                />
              </PopoverContent>
            </Popover>
          </Field>

          <Field>
            <FieldLabel htmlFor="picture">Image</FieldLabel>

            <Input id="picture" type="file" onChange={handleImageChange} />
          </Field>

          <Button className="bg-green-600" onClick={handleSubmit}>Add</Button>
          <p className="text-red-600">{ error }</p>
        </FieldSet>
      </DialogContent>
    </Dialog>
  )
}

export default FormButton