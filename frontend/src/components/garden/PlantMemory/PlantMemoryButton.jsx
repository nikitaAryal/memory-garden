import "./PlantMemoryButton.css";

function PlantMemoryButton({ onClick }) {

    return (

        <button
            className="plant-memory-button"
            onClick={onClick}
        >

            🌱 Plant a New Memory

        </button>

    );

}

export default PlantMemoryButton;