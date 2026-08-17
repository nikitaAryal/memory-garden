import "./PlantMemoryModal.css";
import { useState, useEffect } from "react";
import { createMemory, updateMemory } from "../../../api/memoryApi";
import GardenInput from "../../auth/GardenInput/GardenInput";

import sunflower from "../../../assets/plants/sunflower.png";
import tree from "../../../assets/plants/tree.png";
import lavender from "../../../assets/plants/lavender.png";


function PlantMemoryModal({
    show,
    onClose,
    fetchMemories,
    position,
    editingMemory
}) {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        memory_date: "",
        location: "",
        plant_type: "flower",
        image: null
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [saving, setSaving] = useState(false);


    /* =========================================
       RESET / LOAD FORM
    ========================================= */

    useEffect(() => {

        if (editingMemory) {

            setFormData({
                title: editingMemory.title || "",
                description: editingMemory.description || "",
                memory_date:
                    editingMemory.memory_date?.split("T")[0] || "",
                location: editingMemory.location || "",
                plant_type: editingMemory.plant_type || "flower",
                image: null
            });

            setImagePreview(
                editingMemory.image || null
            );

        } else {

            setFormData({
                title: "",
                description: "",
                memory_date: "",
                location: "",
                plant_type: "flower",
                image: null
            });

            setImagePreview(null);
        }

    }, [editingMemory, show]);


    /* =========================================
       INPUT CHANGE
    ========================================= */

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    /* =========================================
       IMAGE
    ========================================= */

    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setFormData({
            ...formData,
            image: file
        });

        setImagePreview(
            URL.createObjectURL(file)
        );

    };


    /* =========================================
       PLANT TYPE
    ========================================= */

    const selectPlant = (type) => {

        setFormData({
            ...formData,
            plant_type: type
        });

    };


    /* =========================================
       SUBMIT
    ========================================= */

    const handleSubmit = async () => {

        if (!formData.title.trim()) {
            alert("Please give your memory a title 🌱");
            return;
        }

        try {

            setSaving(true);

            const data = new FormData();

            data.append(
                "title",
                formData.title
            );

            data.append(
                "description",
                formData.description
            );

            data.append(
                "memory_date",
                formData.memory_date
            );

            data.append(
                "location",
                formData.location
            );

            data.append(
                "plant_type",
                formData.plant_type
            );


            /* Keep existing position when editing */

            if (editingMemory) {

                data.append(
                    "x_position",
                    editingMemory.x_position
                );

                data.append(
                    "y_position",
                    editingMemory.y_position
                );

            } else {

                data.append(
                    "x_position",
                    position.x
                );

                data.append(
                    "y_position",
                    position.y
                );

            }


            if (formData.image) {

                data.append(
                    "image",
                    formData.image
                );

            }


            if (editingMemory) {

                await updateMemory(
                    editingMemory.id,
                    data
                );

            } else {

                await createMemory(data);

            }


            await fetchMemories();

            onClose();

            alert(
                editingMemory
                    ? "🌿 Memory nurtured successfully!"
                    : "🌸 Memory planted successfully!"
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );

        } finally {

            setSaving(false);

        }

    };


    if (!show) return null;


    return (

        <div
            className="modal-overlay"
            onClick={onClose}
        >

            <div
                className="plant-modal"
                onClick={(e) => e.stopPropagation()}
            >

                {/* =================================
                    CLOSE
                ================================= */}

                <button
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ×
                </button>


                {/* =================================
                    HEADER
                ================================= */}

                <div className="modal-header">

                    <div className="modal-leaf">
                        🌿
                    </div>

                    <h2>
                        {editingMemory
                            ? "Nurture Your Memory"
                            : "Plant a Memory"}
                    </h2>

                    <p>
                        {editingMemory
                            ? "Give this memory a little more care."
                            : "Give a special moment a little place to grow."}
                    </p>

                </div>


                {/* =================================
                    FORM
                ================================= */}

                <div className="memory-form">


                    {/* TITLE */}

                    <div className="form-group">

                        <label>
                            Memory title
                        </label>

                        <GardenInput
                            type="text"
                            placeholder="e.g. My Birthday"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                        />

                    </div>


                    {/* DATE + LOCATION */}

                    <div className="form-row">

                        <div className="form-group">

                            <label>
                                Date
                            </label>

                            <GardenInput
                                type="date"
                                name="memory_date"
                                value={formData.memory_date}
                                onChange={handleChange}
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Location
                            </label>

                            <GardenInput
                                type="text"
                                placeholder="Where was it?"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                            />

                        </div>

                    </div>


                    {/* DESCRIPTION */}

                    <div className="form-group">

                        <label>
                            Your memory
                        </label>

                        <textarea
                            className="memory-story"
                            placeholder="Tell your story..."
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />

                    </div>


                    {/* =================================
                        PLANT TYPE
                    ================================= */}

                    <div className="form-group">

                        <label>
                            Choose how this memory grows
                        </label>

                        <div className="plant-options">


                            {/* HAPPY */}

                            <button
                                type="button"
                                className={`plant-option ${
                                    formData.plant_type === "flower"
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() =>
                                    selectPlant("flower")
                                }
                            >

                                <img
                                    src={sunflower}
                                    alt="Happy memory"
                                />

                                <span>
                                    Happy
                                </span>

                                <small>
                                    A joyful memory
                                </small>

                            </button>


                            {/* CHILDHOOD */}

                            <button
                                type="button"
                                className={`plant-option ${
                                    formData.plant_type === "oak"
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() =>
                                    selectPlant("oak")
                                }
                            >

                                <img
                                    src={tree}
                                    alt="Childhood memory"
                                />

                                <span>
                                    Childhood
                                </span>

                                <small>
                                    A memory that grew you
                                </small>

                            </button>


                            {/* DIFFICULT */}

                            <button
                                type="button"
                                className={`plant-option ${
                                    formData.plant_type === "thorn"
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() =>
                                    selectPlant("thorn")
                                }
                            >

                                <img
                                    src={lavender}
                                    alt="Difficult memory"
                                />

                                <span>
                                    Difficult
                                </span>

                                <small>
                                    Something you overcame
                                </small>

                            </button>

                        </div>

                    </div>


                    {/* =================================
                        IMAGE
                    ================================= */}

                    <div className="form-group">

                        <label>
                            Add a photo
                        </label>

                        <label className="image-upload">

                            {imagePreview ? (

                                <img
                                    src={imagePreview}
                                    alt="Memory preview"
                                    className="image-preview"
                                />

                            ) : (

                                <>

                                    <span className="upload-icon">
                                        📷
                                    </span>

                                    <span>
                                        Add a photo to remember it by
                                    </span>

                                    <small>
                                        JPG, PNG or WEBP
                                    </small>

                                </>

                            )}

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />

                        </label>

                    </div>


                    {/* =================================
                        ACTIONS
                    ================================= */}

                    <div className="modal-actions">

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Maybe later
                        </button>


                        <button
                            type="button"
                            className="plant-submit"
                            onClick={handleSubmit}
                            disabled={saving}
                        >

                            {saving
                                ? "🌿 Growing..."
                                : editingMemory
                                    ? "🌿 Save Memory"
                                    : "🌸 Plant Memory"}

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default PlantMemoryModal;