import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CreateEventPage from "./pages/CreateEventPage";
import EventsListPage from "./pages/EventsListPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow p-4">
          <h1 className="text-xl font-semibold">Events</h1>
        </header>
        <main className="p-6">
          <Routes>
            <Route path="/create-event" element={<CreateEventPage />} />
            <Route path="/events" element={<EventsListPage />} />
            <Route path="*" element={<Navigate to="/create-event" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
