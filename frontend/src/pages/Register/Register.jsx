import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../api/authApi";
import "./Register.css";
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

function Register() {

    const navigate = useNavigate();

const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
});
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // 👇 STEP 4 GOES HERE
    const handleRegister = async () => {

        if (formData.password !== formData.confirmPassword) {

            alert("Passwords do not match.");
            return;

        }

        try {

            await registerUser({
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            alert("🌱 Your garden has been planted!");

            navigate("/");

        } catch (error) {

    console.log(error);

    console.log(error.response);

    console.log(error.response?.data);

    alert(
        error.response?.data?.message ||
        "Registration failed."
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
                <div className="register-header">

    <h1>Plant Your</h1>

    <h2>First Seed</h2>

    <p>Every beautiful garden begins with a single memory.</p>

</div>
                <GardenInput
    type="text"
    name="name"
    value={formData.name}
    onChange={handleChange}
    placeholder="Full Name"
/>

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

<GardenInput
    type="password"
    name="confirmPassword"
    value={formData.confirmPassword}
    onChange={handleChange}
    placeholder="Confirm Password"
/>

<GardenButton
    text="Begin My Garden"
    onClick={handleRegister}
/>

        <AuthLink
    text="Already have a garden?"
    linkText="Step inside"
    to="/"
/>
            </AuthCard>

            

        </Background>

    );
}

export default Register;