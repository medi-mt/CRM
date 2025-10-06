import React from 'react'
import FormInput from "../module/FormInput"
import ItemList from './ItemList'
function Form({ form, setForm }) {
    return (
        <div>
            <FormInput
                type="text"
            />
            <ItemList form={form} setForm={setForm} />
        </div>
    )
}

export default Form