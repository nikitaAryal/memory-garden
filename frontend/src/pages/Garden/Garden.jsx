import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Background from "../../components/layout/Background/Background";
import Sunlight from "../../components/layout/Sunlight/Sunlight";
import Butterfly from "../../components/layout/Butterfly/Butterfly";
import TreeSilhouettes from "../../components/layout/TreeSilhouettes/TreeSilhouettes";
import FloatingLeaves from "../../components/layout/FloatingLeaves/FloatingLeaves";
import MemoryPlant from "../../components/garden/MemoryPlant/MemoryPlant";
import PlantMemoryButton from "../../components/garden/PlantMemory/PlantMemoryButton";
import PlantMemoryModal from "../../components/garden/PlantMemory/PlantMemoryModal";
import MemoryDetails from "../../components/garden/MemoryDetails/MemoryDetails";
import Clouds from "../../components/layout/Clouds/Clouds";
import GardenButton from "../../components/auth/GardenButton/GardenButton";
import GrassField from "../../components/layout/GrassField/GrassField";
import Wildflowers from "../../components/layout/Wildflowers/Wildflowers";
import Sun from "../../components/layout/Sun/Sun";

import {
    getMemories,
    updateMemoryPosition
} from "../../api/memoryApi";

import "./Garden.css";

function Garden() {

    // Stores all memories from the backend
    const [memories, setMemories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [selectedMemory, setSelectedMemory] = useState(null);
    const [editingMemory, setEditingMemory] = useState(null);
    const [plantPosition, setPlantPosition] = useState({
    x: 0,
    y: 0
});

    const handleGardenClick = (e) => {

    const rect = e.currentTarget.getBoundingClientRect();

    setPlantPosition({

        x: e.clientX - rect.left,

        y: e.clientY - rect.top

    });

    setShowModal(true);

};

    // Runs once when the page loads
    useEffect(() => {

        fetchMemories();

    }, []);

    // Fetch memories from backend
    const fetchMemories = async () => {

    try {

        setLoading(true);

        const response = await getMemories();

        setMemories(response.data);

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }

};

    const handleDragEnd = async (id, x, y) => {

    const garden = document.querySelector(".garden-field");
    const rect = garden.getBoundingClientRect();

    const newX = x - rect.left;
    const newY = y - rect.top;

    try {

        await updateMemoryPosition(id, newX, newY);

        fetchMemories();

    } catch (error) {

        console.error(error);

    }

};

const navigate = useNavigate();

const handleLogout = () => {

    const confirmLogout = window.confirm(
        "Leave your Memory Garden?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");

};

    return (

        <Background>

            <Sunlight />

            <Clouds />

            <Sun />

            <Butterfly />

            <TreeSilhouettes />

            <FloatingLeaves />

            {/*<GrassBlades />*/}
            
            <PlantMemoryButton
                onClick={() => setShowModal(true)}
            />
            <PlantMemoryModal
                show={showModal}
                onClose={() => {

                setShowModal(false);

                setEditingMemory(null);

                }}    fetchMemories={fetchMemories}
                position={plantPosition}
                editingMemory={editingMemory}

            />

            <div className="garden-container"
                onClick={handleGardenClick}
            >
                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                🚪 Leave Garden
                </button>

                <h1>🌿 Welcome Home</h1>

                <p>Your memories are waiting to bloom.</p>

                <div className="garden-field">

                    <GrassField />

                    <Wildflowers />

                        {loading ? (

                    <div className="loading-garden">

                        <div className="loading-spinner">🌿</div>

                            <p>Preparing your garden...</p>

                        </div>

                            ) : memories.length === 0 ? (

                        <div className="empty-garden">

                            <div className="empty-icon">
                                🌱
                            </div>

                                <h2>Your garden is waiting...</h2>

                            <p>
                                Plant your very first memory and begin growing your own little forest.
                            </p>

                            <GardenButton
                                text="🌸 Plant First Memory"
                                onClick={() => setShowModal(true)}
                            />

                        </div>

                            ) : (

                            memories.map((memory) => (

                            <MemoryPlant
                                key={memory.id}
                                memory={memory}
                                onClick={() => setSelectedMemory(memory)}
                                onDragEnd={handleDragEnd}
                            />

                        ))

                        )}

                    </div>

            </div>
          
          <MemoryDetails

    memory={selectedMemory}

    onClose={() => setSelectedMemory(null)}

    fetchMemories={fetchMemories}

    onEdit={(memory) => {

        setEditingMemory(memory);

        setShowModal(true);

    }}

/>

        </Background>

    );

}

export default Garden;