import React, { useState } from "react";
import Image from "../assets/images/image-1.jpg";
import { ArrowDownLeft, ArrowRight } from "lucide-react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Auth() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [isSignup, setIsSignUp] = useState(false);
  const [loading, setloading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { refreshSession } = useAuth();

  const handleToggle = () => {
    setError("");
    setIsSignUp(!isSignup);
  };

  const addTestCredentials = () => {
    setForm({ name: "John Doe", email: "johndoe@gmail.com", password: "12345678" });
  }

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSignup) {
      try {
        setloading(true);
        await api.post(
          "/auth/signup",
          {
            name: form.name,
            email: form.email,
            password: form.password,
          },
          { withCredentials: true }
        );

        await refreshSession();
        navigate("/", { replace: true });
        
      } catch (error: any) {
        if (error.response.data.message) {
          setError(error.response.data.message);
        } else {
          setError("Something went wrong.");
        }
      } finally {
        setloading(false);
      }
    } else {
      try {
        setloading(true);
        await api.post(
          "/auth/login",
          {
            email: form.email,
            password: form.password,
          },
          { withCredentials: true }
        );

        await refreshSession();
        navigate("/", { replace: true });

      } catch (error: any) {
        if (error.response.data.message) {
          setError(error.response.data.message);
        } else {
          setError("Something went wrong.");
        }
      } finally {
        setloading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      {/* Card Container */}
      <div className="bg-white w-full max-w-[1200px] h-auto min-h-[700px] md:h-[800px] rounded-4xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative border border-gray-100">
        {/* Window Controls Decoration (Top Left) */}
        <div className="absolute top-6 left-6 flex gap-2 z-10">
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        </div>

        {/* Left Side - Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col relative bg-white">
          {/* Header Link */}
          {/* <div className="mt-8 md:mt-0 mb-12 md:mb-0">
            <a
              href="#"
              className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to home
            </a>
          </div> */}

          {/* Centered Form Content */}
          <div className="flex-1 flex flex-col justify-center max-w-[400px] mx-auto w-full">
            <div className="mb-8">
              <div className="w-8 flex flex-col text-black mb-6 items-center justify-center">
                {/* <LogoIcon className="w-full h-full" /> */}
                <ArrowDownLeft size={28} />
                {/* <ArrowUpRight size={28} /> */}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                {isSignup ? "Create your account" : "Sign in to your account"}
              </h1>
              <p className="mt-2 text-sm text-gray-500 font-medium">
                {isSignup
                  ? "Please continue to create your account"
                  : "Please continue to sign in to your account"}
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSignUp}>
              {isSignup && (
                <div>
                  <label htmlFor="name" className="sr-only">
                    Full name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                    placeholder="Full name"
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                  placeholder="Email"
                />
              </div>

              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  type="password"
                  id="password"
                  name="password"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                  placeholder="Password"
                />
              </div>

              <div onClick={addTestCredentials} className="flex justify-end mt-2 text-sm text-gray-500 font-medium cursor-pointer">Test credentials</div>

              <div className="flex items-center justify-center">
                {error && (
                  <p className="font-medium text-red-500">
                    {error}. Please try again.
                  </p>
                )}
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-colors"
              >
                {loading ? (
                  "loading..."
                ) : (
                  <div className="flex">
                    {isSignup ? "Continue" : "Sign in"}
                    <ArrowRight className="ml-4" size={18} />
                  </div>
                )}
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="px-4 bg-white text-gray-400 font-medium">
                  Or
                </span>
              </div>
            </div>

            <div className="space-y-3 flex flex-col items-center">
              <p className="mt-2 text-sm text-gray-500">
                {isSignup
                  ? "Already have an account?"
                  : "Don't have an account"}
              </p>
              <button
                onClick={handleToggle}
                type="button"
                className="w-full flex items-center justify-center px-4 py-3 border border-gray-200 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {isSignup ? "Sign in" : "Create account"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Visual */}
        <div className="hidden md:block w-1/2 h-full">
          {/* <GeometricPattern /> */}
          <img src={Image} alt="" className="grayscale" />
        </div>
      </div>
    </div>
  );
}

export default Auth;
