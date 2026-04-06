// src/app/[locale]/_components/ParticipationContact.tsx
"use client";

import React, { useState } from "react";
import axios from "axios";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

// Load map dynamically to avoid SSR issues
const ContactMap = dynamic(
  () => import("../../../components/ContactMap/ContactMapWrapper"),
  { ssr: false }
);

const ParticipationContact = () => {
    const t = useTranslations();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    sector: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:1337/api/contacts", {
        data: formData,
      });
      alert("Thank you for contacting us!");
      setFormData({ fullName: "", email: "", phone: "", sector: "", message: "" });
    } catch (err: any) {
      console.error("Error submitting form:", err.response?.data || err.message);
      alert("Error submitting the form. Check console for details.");
    }
  };



  return (
<section>
          
   <div className="relative w-full py-14 md:px-16 bg-white justifybetween">
  {/* Left decorative image */}
  <div
    dir="ltr"
    className="absolute w-full flex justify-between px-15 md:px-16 items-start max-w-none lg:max-w-full lg:container"
  >
    <img
      src="/assets/common/about-page.svg"
      alt=""
      className="w-[290px] hidden lg:block"
      aria-hidden="true"
    />
  </div>

  {/* Right decorative image (moved to top) */}
  <div
    dir="rtl"
    className="absolute top-10 right-0 flex px-5 items-start max-w-none lg:max-w-full lg:container"
  >
    <img
      src="/assets/common/about-page.svg"
      alt=""
      className="w-[265px] hidden lg:block rotate-180 mt-[-30px]"
      aria-hidden="true"
    />
  </div>
       
        
      {/* Header */}
      <div className="mb-10">
        <p className="text-gray-600 uppercase tracking-wide">{t("pages.participation.contactus")}</p>
        <div className="flex flex-wrap items-baseline gap-2">
          <h2 className="text-red-700 text-3xl md:text-4xl font-bold">{t("pages.participation.contactus1")}</h2>
          <span className="text-red-950 text-2xl md:text-3xl font-normal">
           {t("pages.participation.contactus2")}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left: Map + Contact Info */}
        <div className="flex flex-col w-full md:w-[28rem] gap-6">
          <div className="w-full h-[20rem] md:h-[22rem] rounded-md overflow-hidden">
            <ContactMap key={Math.random()} />
          </div>

          <div className="bg-gray-50 rounded-md p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">{t("pages.participation.contactdetails")}</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-red-600">📞</span>
                  <span className="font-semibold">{t("pages.participation.phone1")}</span>
                </div>
                <span className="text-gray-800">+968 80000070</span>
              </li>
              <li className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-red-600">✉️</span>
                  <span className="font-semibold">{t("pages.participation.email")}</span>
                </div>
                <span className="text-gray-800">info@tejarah.gov.om</span>
              </li>
              <li className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-red-600">📍</span>
                  <span className="font-semibold">{t("pages.participation.location")}</span>
                </div>
                <a
                  href="https://maps.app.goo.gl/13E9QMXY7q8r7tbw7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 font-bold hover:underline flex items-center gap-1"
                >
                  {t("pages.participation.view")} →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 p-6 rounded-md shadow-sm space-y-5 w-full"
        >
          <div>
            <label className="block text-gray-700 font-bold mb-1">
              {t("pages.participation.fullname")}<span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder={t("pages.participation.fullnametext")}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-bold mb-1">
               {t("pages.participation.email")} <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t("pages.participation.emailtext")}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">
               {t("pages.participation.phone")}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t("pages.participation.phonetext")}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">
              {t("pages.participation.sector")} <span className="text-red-600">*</span>
            </label>
            <select
              name="sector"
              value={formData.sector}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 focus:outline-none"
              required
            >
              <option value="">{t("pages.participation.sectortext")}</option>
              <option value="Industry">Industry</option>
              <option value="Tourism">Tourism</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Finance">Finance</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">
             {t("pages.participation.letter")} <span className="text-red-600">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t("pages.participation.lettertext")}
              rows={4}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 focus:outline-none"
              required
            ></textarea>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-red-700 text-white font-semibold px-8 py-3 rounded-md hover:bg-red-800 transition w-full md:w-auto"
            >
              {t("pages.participation.submit")}
            </button>
          </div>
        </form>
      </div>

     
    </div>
    
     </section>
  );
};


export default ParticipationContact;
