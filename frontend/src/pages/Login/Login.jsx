import { useState } from "react";
import { loginUser } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import TreeSilhouettes from "../../components/layout/TreeSilhouettes/TreeSilhouettes";
import AuthCard from "../../components/auth/AuthCard/AuthCard";
import GardenInput from "../../components/auth/GardenInput/GardenInput";
import GardenButton from "../../components/auth/GardenButton/GardenButton";
import Background from "../../components/layout/Background/Background";
import Sunlight from "../../components/layout/Sunlight/Sunlight";
import Grass from "../../components/layout/Grass/Grass";
import FloatingLeaves from "../../components/layout/FloatingLeaves/FloatingLeaves";
import GrassBlades from "../../components/layout/GrassBlades/GrassBlades";
import FlowerCorner from "../../components/layout/FlowerCorner/FlowerCorner";
import VineFrame from "../../components/layout/VineFrame/VineFrame";
import AuthLink from "../../components/auth/AuthLink/AuthLink";
import { toast } from "react-toastify";

function Login() {
    const navigate = useNavigate();

const [formData, setFormData] = useState({
    email: "",
    password: ""
});

const handleChange = (e) => {

    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });

};

const handleLogin = async () => {

    if (!formData.email || !formData.password) {
        alert("Please enter email and password.");
        return;
    }

    try {

        const response = await loginUser({
            email: formData.email,
            password: formData.password
        });

        localStorage.setItem("token", response.data.token);

        localStorage.setItem(
            "user",
            JSON.stringify(response.data.user)
        );

toast.success(
    `🌿 Welcome back, ${response.data.user.name}!`
);
        navigate("/garden");

    } catch (error) {

    console.log("Full Error:", error);

    console.log("Response:", error.response);

    console.log("Data:", error.response?.data);

toast.error(
    error.response?.data?.message || "Login failed."
);
}

};
    return (

        <Background>

            <Sunlight />

            <TreeSilhouettes />

            <FloatingLeaves />

            <Grass />

            <GrassBlades />

            <AuthCard>

                <FlowerCorner position="top-left" />

                <FlowerCorner position="bottom-right" />

                <VineFrame />
                <div className="login-header">

    <h1>Step Into</h1>

    <h2>Your Garden</h2>

    <p>Your memories are waiting to bloom.</p>

</div>
                <GardenInput
    type="email"
    name="email"
    value={formData.email}
    onChange={handleChange}
    placeholder="Email"
/>

                <GardenInput
    type="password"
    name="password"
    value={formData.password}
    onChange={handleChange}
    placeholder="Password"
/>

               <GardenButton
    text="Enter Garden"
    onClick={handleLogin}
/>
            <AuthLink
    text="New to Memory Garden?"
    linkText="Plant your first seed"
    to="/register"
/>
            </AuthCard>

        

        </Background>

    );
}

export default Login;