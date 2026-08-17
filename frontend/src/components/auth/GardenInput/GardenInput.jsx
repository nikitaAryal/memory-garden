import "./GardenInput.css";

function GardenInput({
    type,
    placeholder,
    name,
    value,
    onChange
}) {

    return (

        <input
            className="garden-input"
            type={type}
            placeholder={placeholder}
            name={name}
            value={value}
            onChange={onChange}
        />

    );

}

export default GardenInput;