import "./MemoryDetails.css";
import { deleteMemory } from "../../../api/memoryApi";

function MemoryDetails({ memory, onClose, fetchMemories, onEdit }) {
    console.log(memory);
    if (!memory) return null;
    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Remove this memory from your garden?"
        );

        if (!confirmDelete) return;

        try {

            await deleteMemory(memory.id);

            await fetchMemories();

            onClose();

            alert("🌿 Memory removed successfully!");

        } catch (error) {

            console.error(error);

            alert("Failed to delete memory.");

        }

    };

    return (

        <div className="memory-overlay"
            onClick={onClose}
            >
            <div className="memory-details"
                onClick={(e) => e.stopPropagation()}
                >
                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2>{memory.title}</h2>

                {memory.image && (

                    <img
                        src={memory.image}
                        alt={memory.title}
                        className="memory-image"
                    />

                )}

                <p className="memory-date">

                    📅 {memory.memory_date?.split("T")[0]}

                </p>

                <p className="memory-location">

                    📍 {memory.location || "Unknown"}

                </p>

                <p className="memory-description">

                    {memory.description}

                </p>

                <button

    className="edit-btn"

    onClick={() => {

        onClose();

        onEdit(memory);

    }}

>

    ✏️ Edit Memory

</button>

                <button
                    className="delete-btn"
                    onClick={handleDelete}
>
    🗑 Delete Memory
</button>

            </div>

        </div>

    );

}

export default MemoryDetails;