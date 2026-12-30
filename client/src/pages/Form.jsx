export default function Form({ name, id, type = 'text', minLength = 0, maxLength, placeholder, required = false, value, onChange }) {
    return (
        <div className="form-field">
            <label htmlFor={name}>{name}</label>
            <input type={type} name={name} id={id} minLength={minLength} maxLength={maxLength} placeholder={placeholder} required={required} value={value} onChange={onChange} />
        </div>
    )
}