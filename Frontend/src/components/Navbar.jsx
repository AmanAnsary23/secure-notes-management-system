import {
  Plus,
  Bell,
  LogOut,
  UserCircle2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";
import toast from "react-hot-toast";

function Navbar({ onCreate }) {

  const navigate = useNavigate();

  const handleLogout = async () => {

    try {

      await logoutUser();

    } catch (error) {

      console.log(error);

    }

    localStorage.removeItem("token");

    toast.success("Logout Successful");

    navigate("/");

  };

  return (
    <header className="border-b border-[#334155] bg-[#111827]">

      <div className="flex h-20 items-center justify-between px-8">

        <div>

          <h1 className="text-3xl font-bold text-white">
            Notes Management
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Organize your work efficiently
          </p>

        </div>

        <div className="flex items-center gap-5">



          <button
            onClick={onCreate}
            className="flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-[#1D4ED8]"
          >

            <Plus size={18} />

            New Note

          </button>

          <button
            className="rounded-xl bg-[#1E293B] p-3 text-slate-300 transition hover:bg-[#334155]"
          >
            <Bell size={20} />
          </button>

          <button
            className="rounded-xl bg-[#1E293B] p-3 text-slate-300 transition hover:bg-[#334155]"
          >
            <UserCircle2 size={22} />
          </button>

          <button
            onClick={handleLogout}
            className="rounded-xl bg-[#1E293B] p-3 text-slate-300 transition hover:bg-red-500 hover:text-white"
          >
            <LogOut size={20} />
          </button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;