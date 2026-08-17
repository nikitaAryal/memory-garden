import API from "./authApi";

export const getMemories = () => {

    return API.get("/memories", {

        headers: {

            Authorization: `Bearer ${localStorage.getItem("token")}`

        }

    });

};

export const createMemory = (formData) => {

    return API.post(

        "/memories",

        formData,

        {

            headers: {

                Authorization: `Bearer ${localStorage.getItem("token")}`,

                "Content-Type": "multipart/form-data"

            }

        }

    );

};

export const deleteMemory = (id) => {

    return API.delete(

        `/memories/${id}`,

        {

            headers: {

                Authorization: `Bearer ${localStorage.getItem("token")}`

            }

        }

    );

};

export const updateMemory = (id, formData) => {

    return API.put(

        `/memories/${id}`,

        formData,

        {

            headers: {

                Authorization: `Bearer ${localStorage.getItem("token")}`,

                "Content-Type": "multipart/form-data"

            }

        }

    );

};

export const updateMemoryPosition = (id, x, y) => {

    return API.put(

        `/memories/${id}/position`,

        {
            x_position: x,
            y_position: y
        },

        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }

    );

};