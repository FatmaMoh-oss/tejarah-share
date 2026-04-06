"use client";

import React, { useState } from "react";
import {
  Home,
  Settings,
  Users,
  Building2,
  ClipboardList,
  FileText,
  MapPin,
  Briefcase,
  Inbox,
  ChevronDown,
  ChevronLeft,
  BookOpen,
  Layers,
} from "lucide-react";

export default function Sidebar() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const toggleGroup = (group: string) => {
    setOpenGroup(openGroup === group ? null : group);
  };

  const menu = [
    {
      title: "الصفحة الرئيسية",
      icon: <Home size={18} />,
      items: ["لوحة التحكم", "التقارير", "مخطط الطلبات"],
    },
    {
      title: "الإعدادات العامة",
      icon: <Settings size={18} />,
      items: [
        "الإعدادات",
        "الضبط",
        "طلب الدور",
        "الدور",
        "المستخدمون",
        "السياسات",
        "تطبيق السياسات",
        "اتفاقية مستوى الخدمة",
      ],
    },
    {
      title: "الهيكل الإداري",
      icon: <Building2 size={18} />,
      items: ["المديرية", "الدائرة", "القسم", "المكتب البريدي", "المحافظة", "الولاية"],
    },
    {
      title: "الموظفون والبيانات الوظيفية",
      icon: <Users size={18} />,
      items: ["الموظفون", "المسمى الوظيفي", "الدرجة المالية", "الدرجة العلمية", "التخصص", "نوع التعاقد"],
    },
    {
      title: "الخدمات والطلبات",
      icon: <ClipboardList size={18} />,
      items: [
        "دليل الخدمات",
        "تفعيل الخدمات",
        "نوع التوريد",
        "طلبات العمل",
        "طلبات منجزة",
        "طلبات معتمدة",
        "طلبات قيد المعالجة",
        "طلبات غير معتمدة",
        "طلبات مرفوضة",
        "طلبات تحتاج إلى تحديث",
      ],
    },
    {
      title: "المعاملات والمتابعة",
      icon: <FileText size={18} />,
      items: ["المعاملة", "كل الطلبات"],
    },
  ];

  return (
    <aside
      dir="rtl"
      className="w-72 h-screen bg-gray-50 border-l border-gray-200 p-3 overflow-y-auto"
    >
      <div className="text-center text-lg font-bold text-indigo-700 mb-4">
        القائمة الرئيسية
      </div>

      {menu.map((group) => (
        <div key={group.title} className="mb-3">
          <button
            onClick={() => toggleGroup(group.title)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-indigo-100 text-gray-700 font-semibold transition"
          >
            <div className="flex items-center gap-2">
              {group.icon}
              <span>{group.title}</span>
            </div>
            {openGroup === group.title ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronLeft size={16} />
            )}
          </button>

          {openGroup === group.title && (
            <ul className="mt-2 ml-4 space-y-1 text-gray-600 text-sm">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="px-3 py-1.5 rounded-md hover:bg-indigo-50 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </aside>
  );
}
