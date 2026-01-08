"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function Register() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });
    const [error, setError] = useState("");

    const { data: session, status } = useSession();
    if (status === "loading") return null;
    if (session) redirect("/");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });

        const data = await res.json();

        if (!res.ok) {
            toast.error(data.error || "Registration failed");
        } else {
            toast.success("Registration successful. Please login.");
            router.push("/login");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20">
            <h1 className="text-2xl font-bold mb-4">Create Account</h1>

            {error && <p className="text-red-600 mb-2">{error}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    className="border p-2 w-full mb-2"
                    placeholder="Name"
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                />
                <input
                    className="border p-2 w-full mb-2"
                    placeholder="Email"
                    type="email"
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                />
                <input
                    className="border p-2 w-full mb-4"
                    type="password"
                    placeholder="Password"
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                />

                <button className="bg-blue-600 text-white w-full py-2">
                    Register
                </button>
            </form>
            {/* ✅ Login LINK */}
            <p className="text-center mt-4">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600">
                    Login
                </Link>
            </p>
        </div>
    );
}
