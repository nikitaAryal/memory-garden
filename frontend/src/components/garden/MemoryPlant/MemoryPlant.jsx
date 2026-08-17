import "./MemoryPlant.css";

import sunflower from "../../../assets/plants/sunflower.png";
import lavender from "../../../assets/plants/lavender.png";
import tree from "../../../assets/plants/tree.png";

function MemoryPlant({
    memory,
    onClick,
    onDragEnd
}) {

    const plantImages = {

        flower: {
            image: sunflower,
            size: 65
        },

        oak: {
            image: tree,
            size: 250
        },

        thorn: {
            image: lavender,
            size: 50
        }

    };


    const getGrowthStage = (memoryDate) => {

    if (!memoryDate) {
        return "new";
    }

    const createdDate = new Date(memoryDate);
    const today = new Date();

    const difference =
        today.getTime() - createdDate.getTime();

    const days =
        difference / (1000 * 60 * 60 * 24);

    if (days < 7) {
        return "new";
    }

    if (days < 30) {
        return "growing";
    }

    if (days < 180) {
        return "blooming";
    }

    return "mature";
};

    const growthStage =
    getGrowthStage(memory.memory_date);

        const plant = plantImages[memory.plant_type];

    return (

        <div
            className={`memory-plant growth-${growthStage}`}

            draggable

            onDragStart={(e) => {
                e.stopPropagation();
            }}

            onDragEnd={(e) => {

                onDragEnd(
                    memory.id,
                    e.clientX,
                    e.clientY
                );

            }}

            onClick={(e) => {

                e.stopPropagation();

                onClick();

            }}

            style={{
                left: `${memory.x_position}px`,
                top: `${memory.y_position}px`
            }}
        >

            <div className="plant-glow" />

            <div className="plant-icon">

    <img
        src={plant.image}
        alt={memory.plant_type}
        style={{
            width: `${plant.size}px`
        }}
    />

</div>


            <div className="memory-preview">

                <strong>
                    {memory.title}
                </strong>

                {memory.memory_date && (
                    <span>
                        {new Date(
                            memory.memory_date
                        ).toLocaleDateString(
                            "en-US",
                            {
                                month: "short",
                                day: "numeric",
                                year: "numeric"
                            }
                        )}
                    </span>
                )}

            </div>


            

        </div>

    );
}

export default MemoryPlant;