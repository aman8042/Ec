import { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Button,
    Alert,
    Paper,
    CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../axios";

export default function Dashboard() {
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userData = localStorage.getItem("user");

        if (!token) {
            navigate("/login");
            return;
        }

        if (userData) {
            setUser(JSON.parse(userData));
        }

        getProtectedData();
    }, [navigate]);

    const getProtectedData = async () => {
        setLoading(true);
        setError("");
        setMessage("");

        try {
            const res = await api.get("/protected", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });

            if (res.data) {
                setMessage(res.data.message);
                if (res.data.user) {
                    setUser(res.data.user);
                }
            }
        } catch (err) {
            const status = err.response?.status;
            const msg =
                err.response?.data?.message || "Failed to fetch protected data";

            setError(msg);

            if (status === 401 || status === 403) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <Box sx={{ maxWidth: 600, mx: "auto", mt: 4, p: 3 }}>
            <Paper sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>
                    Welcome {user?.username || "User"} 👋
                </Typography>

                <Typography variant="body1" gutterBottom>
                    Email: {user?.email || "N/A"}
                </Typography>

                <Box sx={{ mb: 3, mt: 2 }}>
                    <Button
                        variant="contained"
                        onClick={getProtectedData}
                        disabled={loading}
                        sx={{ mr: 2 }}
                    >
                        {loading ? <CircularProgress size={20} /> : "Get Protected Data"}
                    </Button>

                    <Button variant="outlined" color="error" onClick={logout}>
                        Logout
                    </Button>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                {message && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        {message}
                    </Alert>
                )}
            </Paper>
        </Box>
    );
}
