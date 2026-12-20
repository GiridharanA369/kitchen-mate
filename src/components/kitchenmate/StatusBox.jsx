import React from 'react'
import {Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

const StatusBox = ({ status, setStatus }) => {
    const status_list = ["All", "Safe", "Use Soon", "Expiring Soon", "Expired"]

    return (
        <Combobox items={status_list} value={status} onValueChange={(newStatus) => setStatus(newStatus)}>
            <ComboboxInput
                className="w-50"
                placeholder="Select status"
                readOnly
            />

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
    )
}

export default StatusBox