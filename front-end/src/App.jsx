import React, { useState } from "react";
import About from "./components/About";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";


export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
    <HomePage />
    </div>
  );
}