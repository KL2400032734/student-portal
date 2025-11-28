import React from "react";
import Students from "./components/students.jsx";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold">Student Portal</h1>
      </header>

      <main className="p-6">
        <Students />
      </main>
    </div>
  );
}
