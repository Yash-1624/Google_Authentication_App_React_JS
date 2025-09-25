// src/Components/GoogleLoginButton.jsx
import React, { useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase";

const GoogleLoginButton = () => {
    const [user, setUser] = useState(null);

    const handleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider);
            setUser(result.user);
            alert(`✅ Signed in as ${result.user.displayName}`);
            console.log("User Info:", result.user);
        } catch (error) {
            console.error("Login Failed:", error);
            alert("❌ Login failed. Please try again.");
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            alert("🚪 Signed out successfully!");
        } catch (error) {
            console.error("Logout Failed:", error);
            alert("❌ Error signing out.");
        }
    };

    return (
        <div>
            {user ? (
                <>
                    <p>👋 Welcome, {user.displayName}</p>
                    <button
                        onClick={handleLogout}
                        style={{
                            padding: "10px 20px",
                            borderRadius: "12px",
                            background: "#764ba2",
                            color: "#fff",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "600",
                            marginTop: "20px",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
                        }}
                    >
                        Sign Out
                    </button>
                </>
            ) : (
                <button
                    onClick={handleLogin}
                    style={{
                        padding: "10px 20px",
                        borderRadius: "12px",
                        background: "#667eea",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: "600",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
                    }}
                >
                    Sign In with Google
                </button>
            )}
        </div>
    );
};

export default GoogleLoginButton;
