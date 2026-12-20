import React from 'react'
import StatusBox from './StatusBox'
import FormButton from './FormButton'

const Actions = ({ status, setStatus, formData, setFormData, image, setImage, setFoodList }) => {
  return (
    <div className="flex justify-between w-[90%] mx-auto">
      <StatusBox status={status} setStatus={setStatus} />

      <FormButton
        formData={formData}
        setFormData={setFormData}
        image={image}
        setImage={setImage}
        setFoodList={setFoodList}
      />
    </div>
  )
}

export default Actions