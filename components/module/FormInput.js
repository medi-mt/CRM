import React from 'react'

function FormInput({ name, label, type, value, onChange, placeholder, }) {
    return (
        <div className="form-input">
            <label>{label}</label>
            <input
                name={name}
                type={type}
                onChange={onChange}
                placeholder={placeholder}
                value={value}
            />
        </div>
    )
}

export default FormInput