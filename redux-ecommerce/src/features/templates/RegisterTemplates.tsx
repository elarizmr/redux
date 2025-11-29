import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    salutation: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.salutation) {
      setMessage({ text: "Please select a salutation", type: "error" });
      return false;
    }
    if (!formData.firstName || !formData.lastName) {
      setMessage({ text: "First name and last name are required", type: "error" });
      return false;
    }
    if (!formData.dateOfBirth) {
      setMessage({ text: "Date of birth is required", type: "error" });
      return false;
    }
    if (!formData.email) {
      setMessage({ text: "Email is required", type: "error" });
      return false;
    }
    if (!formData.password || formData.password.length < 6) {
      setMessage({ text: "Password must be at least 6 characters", type: "error" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          name: `${formData.firstName} ${formData.lastName}`,
          salutation: formData.salutation,
          firstName: formData.firstName,
          lastName: formData.lastName,
          dateOfBirth: formData.dateOfBirth,
          createdAt: new Date().toISOString()
        }),
      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      const data = await response.json();
      console.log("User registered:", data);

      setMessage({
        text: "Registration successful! Redirecting to login... 🎉",
        type: "success"
      });

      setTimeout(() => {
        navigate("/Login");
      }, 2000);

    } catch (error) {
      console.error("Error:", error);
      setMessage({
        text: "Registration failed. Please try again or check if JSON Server is running.",
        type: "error"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen w-full bg-[#064633] px-6 py-10 md:px-16 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 rounded-[40px] bg-[#063d2e] p-6 md:grid-cols-[1.2fr,1fr] md:p-10 lg:p-12">
         
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
              REGISTER NOW
            </h1>
            <p className="mt-2 text-sm md:text-base text-gray-200 max-w-xl">
              Join the Jägermeister family. Don&apos;t miss out, the ice-cold fun starts here!
            </p>

            <div className="mt-4 flex items-center gap-3 rounded-full bg-black/30 px-4 py-2 text-xs md:text-sm text-gray-100">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-sm">
                i
              </span>
              <span>Fields marked with * are required</span>
            </div>

            {message.text && (
              <div
                className={`mt-4 rounded-full px-4 py-3 text-sm font-medium ${
                  message.type === "success"
                    ? "bg-green-500/20 text-green-100 border border-green-500/30"
                    : "bg-red-500/20 text-red-100 border border-red-500/30"
                }`}
              >
                {message.text}
              </div>
            )}

            <div className="mt-6 space-y-6">
             
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-300">
                  Personal information
                </h2>

                <div className="mt-3">
                  <p className="text-xs mb-2 text-gray-100">
                    Salutation<span className="text-red-400">*</span>
                  </p>
                  <div className="flex gap-4 text-sm text-gray-200">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="salutation"
                        value="Mr"
                        checked={formData.salutation === "Mr"}
                        onChange={handleInputChange}
                        className="accent-[#f4743b]"
                      />
                      <span>Mr</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="salutation"
                        value="Mrs"
                        checked={formData.salutation === "Mrs"}
                        onChange={handleInputChange}
                        className="accent-[#f4743b]"
                      />
                      <span>Mrs</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="salutation"
                        value="Other"
                        checked={formData.salutation === "Other"}
                        onChange={handleInputChange}
                        className="accent-[#f4743b]"
                      />
                      <span>Other</span>
                    </label>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-gray-200">
                      First Name<span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white outline-none focus:border-white/40"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-gray-200">
                      Last Name<span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white outline-none focus:border-white/40"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1 block text-xs text-gray-200">
                    Date of Birth<span className="text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white outline-none focus:border-white/40"
                  />
                </div>
              </div>

          
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-300">
                  Account
                </h2>

                <div className="mt-3 space-y-4">
                  <div>
                    <label className="mb-1 block text-xs text-gray-200">
                      E-Mail<span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white outline-none focus:border-white/40"
                      placeholder="example@email.com"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-gray-200">
                      Password<span className="text-red-400">*</span>
                    </label>
                    <div className="flex items-center rounded-full border border-white/10 bg-black/20 px-4">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="w-full bg-transparent py-2.5 text-sm text-white outline-none"
                        placeholder="Min 6 characters"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-lg hover:scale-110 transition"
                      >
                        {showPassword ? "" : ""}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <p className="pt-2 text-[11px] leading-relaxed text-gray-300">
                By creating an account, you agree to our privacy policy and the terms of use.
                You will receive current information from Jägermeister about products, offers and
                other benefits by e-mail.
              </p>

              <div className="pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#f37930] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-[#ff944d] transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/20">
                    {isLoading ? "" : ""}
                  </span>
                  <span>{isLoading ? "REGISTERING..." : "JOIN NOW"}</span>
                </button>
              </div>
            </div>
          </div>

          
        
        </div>
      </div>
    </section>
  );
};

export default Register;
