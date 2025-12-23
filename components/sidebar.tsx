"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Type,
  List,
  ChevronDown,
  ChevronRight,
  Calendar,
  Clock,
  Upload,
  Square,
  User,
  MoreHorizontal,
  MousePointer2,
  LayoutGrid,
  Layers,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const pathname = usePathname();

  const [openComponents, setOpenComponents] = useState(true);
  const [openModals, setOpenModals] = useState(true);

  const componentsItems = [
    { label: "TextField", path: "/textfield", icon: Type },
    { label: "TextArea", path: "/textarea", icon: List },
    { label: "Dropdown", path: "/dropdown", icon: MousePointer2 },
    { label: "DatePicker", path: "/datepicker", icon: Calendar },
    { label: "TimePicker", path: "/timepicker", icon: Clock },
    { label: "FileUpload", path: "/fileupload", icon: Upload },
    { label: "Buttons", path: "/ui-buttons", icon: Square },
    { label: "Status", path: "/status", icon: Layers },
    { label: "Progress Bar", path: "/progress", icon: LayoutGrid },
    { label: "Metrics", path: "/metrics", icon: LayoutGrid },
    { label: "Table", path: "/table", icon: LayoutGrid },
  ];

  const modalItems = [
    { label: "Modal", path: "/modal", icon: Square },
    { label: "Tooltip", path: "/tooltip", icon: List },
    { label: "cards", path: "/cards", icon: List },
    { label: "stepper", path: "/stepper", icon: List },
  ];

  /** Auto open group if route matches */
  useEffect(() => {
    if (componentsItems.some(i => i.path === pathname)) {
      setOpenComponents(true);
    }
    if (modalItems.some(i => i.path === pathname)) {
      setOpenModals(true);
    }
  }, [pathname]);

  return (
    <aside className="fixed left-0 top-0 w-64 h-screen bg-[#F6F6F6] border-r flex flex-col">
      
      {/* LOGO */}
      <div className="p-4 border-b bg-white flex items-center gap-2">
        <img src="/logo.png" className="w-7 h-7" />
        <span className="font-semibold text-lg">Design System</span>
      </div>

      {/* MENU */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">

        {/* DASHBOARD */}
        <Link
          href="/"
          className={`flex items-center gap-3 px-3 py-2 rounded-md transition
            ${pathname === "/" ? "bg-blue-600 text-white" : "hover:bg-gray-200"}
          `}
        >
          <Home size={18} />
          Home
        </Link>

        {/* COMPONENTS */}
        <div>
          <button
            onClick={() => setOpenComponents(!openComponents)}
            className="flex w-full items-center justify-between px-3 py-2 rounded-md hover:bg-gray-200"
          >
            <div className="flex items-center gap-3">
              <Square size={18} />
              <span className="font-medium">Components</span>
            </div>
            {openComponents ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>

          {openComponents && (
            <div className="pl-9 mt-1 space-y-1">
              {componentsItems.map(item => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md transition
                    ${pathname === item.path
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-200"}
                  `}
                >
                  <item.icon size={16} />
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* MODALS */}
        <div>
          <button
            onClick={() => setOpenModals(!openModals)}
            className="flex w-full items-center justify-between px-3 py-2 rounded-md hover:bg-gray-200"
          >
            <div className="flex items-center gap-3">
              <Square size={18} />
              <span className="font-medium">Modals</span>
            </div>
            {openModals ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>

          {openModals && (
            <div className="pl-9 mt-1 space-y-1">
              {modalItems.map(item => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md transition
                    ${pathname === item.path
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-200"}
                  `}
                >
                  <item.icon size={16} />
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="p-4 border-t bg-white">
        <div className="flex items-center justify-between p-2 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <User size={18} />
            <span>John Doe</span>
          </div>
          <MoreHorizontal size={18} />
        </div>
        <p className="text-xs mt-2 text-center text-gray-500">
          ©2025 Design System
        </p>
      </div>
    </aside>
  );
}
