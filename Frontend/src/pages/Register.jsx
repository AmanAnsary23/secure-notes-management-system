import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await registerUser(formData);

      toast.success(response.message);

      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-[#334155] bg-[#1E293B] p-10">

        <h1 className="text-3xl font-bold text-[#F8FAFC]">
          Create Account
        </h1>

        <p className="mt-2 text-sm text-[#94A3B8]">
          Register to start managing your notes
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-[#334155] bg-[#0F172A] px-4 py-3 text-[#F8FAFC] placeholder:text-[#64748B] outline-none focus:border-[#2563EB]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-[#334155] bg-[#0F172A] px-4 py-3 text-[#F8FAFC] placeholder:text-[#64748B] outline-none focus:border-[#2563EB]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="w-full rounded-xl border border-[#334155] bg-[#0F172A] px-4 py-3 text-[#F8FAFC] placeholder:text-[#64748B] outline-none focus:border-[#2563EB]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#2563EB] py-3 font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Create Account
          </button>

        </form>

        <div className="mt-8 border-t border-[#334155] pt-6 text-center text-sm text-[#94A3B8]">
          Already have an account?

          <Link
            to="/"
            className="ml-2 font-medium text-[#2563EB] hover:text-[#60A5FA]"
          >
            Login
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Register;