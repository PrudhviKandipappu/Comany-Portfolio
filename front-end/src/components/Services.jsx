import React, { useState } from "react";


const services = [
    {
    title: "Web Application Development",
    desc: "High‑performance, scalable, and secure web platforms.",
    documentation: "Our development process includes architecture planning, CI/CD pipelines, testing, and complete deployment documentation."
    },
    {
    title: "Mobile Apps",
    desc: "Cross‑platform mobile solutions for iOS and Android.",
    documentation: "Includes UI/UX workflows, API integration specs, and full lifecycle support."
    },
    {
    title: "Cloud & DevOps",
    desc: "Cloud infrastructure, automation, and monitoring.",
    documentation: "We provide IaC templates, observability dashboards, and HA/DR documentation."
    }
];


export default function Services() {
    const [selected, setSelected] = useState(null);


    return (
        <section className="py-20 px-6 bg-gray-100">
        <h2 className="text-3xl font-semibold mb-8 text-center">Our Services</h2>


        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((s, i) => (
        <div
        key={i}
        className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
        onClick={() => setSelected(s)}
        >
        <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
        <p className="text-gray-700">{s.desc}</p>
        </div>
        ))}
        </div>


        {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl max-w-lg w-full">
        <h3 className="text-2xl font-semibold mb-4">{selected.title}</h3>
        <p className="text-gray-700 mb-6">{selected.documentation}</p>
        <button
        onClick={() => setSelected(null)}
        className="px-4 py-2 bg-gray-900 text-white rounded-lg"
        >
        Close
        </button>
        </div>
        </div>
        )}
        </section>
    );
}