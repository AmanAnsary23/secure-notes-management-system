import {
  LayoutDashboard,
  StickyNote,
  AlertTriangle,
  Clock3,
  CheckCircle2,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 border-r border-[#334155] bg-[#111827]">

      <div className="p-8">

        <h1 className="text-2xl font-bold text-white">
          Notes
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Productivity Workspace
        </p>

      </div>

      <nav className="px-4">

        <button className="mb-2 flex w-full items-center gap-3 rounded-xl bg-[#2563EB] px-4 py-3 text-white">

          <LayoutDashboard size={20} />

          Dashboard

        </button>

        <button className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-[#1E293B]">

          <StickyNote size={20} />

          All Notes

        </button>

        <button className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-[#1E293B]">

          <AlertTriangle size={20} />

          High Priority

        </button>

        <button className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-[#1E293B]">

          <Clock3 size={20} />

          Medium Priority

        </button>

        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-[#1E293B]">

          <CheckCircle2 size={20} />

          Low Priority

        </button>

      </nav>

    </aside>
  );
}

export default Sidebar;