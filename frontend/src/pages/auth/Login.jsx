import { useState } from "react";
import { loginUser } from "../../services/authService";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import FormError from "../../components/ui/FormError";

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    

    const handleChange = (e) => {
        setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevents page reload
        setError("");
        setLoading(true);

        if (!formData.email || !formData.password) {
        setError("Please fill in all fields.");
        setLoading(false);
        return;
        }

        try {
            const res = await loginUser(formData);

            const token = res.data.data;
            const user = res.data.user;

            // stocker
            login(user, token);
            
            // redirection
            if (user.role === "donor") navigate("/donor");
            else if (user.role === "association") navigate("/association");
            else navigate("/admin");

        } catch (err) {
            setError(
                err?.response?.data?.message || "Invalid credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-md mx-auto mt-[50px]">
            <h2 className="mb-6 text-center text-2xl font-bold">
            Login
            </h2>

            <FormError message={error} />

            <form onSubmit={handleSubmit} className="space-y-4">
            
            <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
            />

            <Input
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
            />

            <Button type="submit" disabled={loading}>
                {loading ? "Connexion..." : "Login"}
            </Button>
            </form>
            <p className="text-center mt-6 text-gray-600">
                You don't have an account yet?{" "}
                <Link
                    to="/register"
                    className="text-green-600 hover:underline font-semibold"
                >
                    Create account
                </Link>
            </p>
        </Card>
    );
};
export default Login;
