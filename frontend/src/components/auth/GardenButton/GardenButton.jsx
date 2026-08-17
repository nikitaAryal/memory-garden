import "./GardenButton.css";

function GardenButton({

    text,

    onClick,

    type = "button"

}) {

    return (

        <button

            className="garden-button"

            onClick={onClick}

            type={type}

        >

            {text}

        </button>

    );

}

export default GardenButton;