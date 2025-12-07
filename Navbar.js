import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ showCreateButton = false, showListButton = false }) {
    const navigate = useNavigate()

    return (
        <nav className="bg-indigo-700 text-white shadow-md sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold tracking-wide">Event Manager</h1>
                <div className="flex items-center gap-6">
                    {showCreateButton && (
                        <button
                            onClick={() => navigate("/create-event")}
                            className="px-5 py-2 bg-white text-indigo-700 font-medium rounded-lg shadow-sm hover:bg-gray-100 transition-colors"
                        >
                            + Create Event
                        </button>
                    )}
                    {showListButton && (
                        <button
                            onClick={() => navigate("/events")}
                            className="px-5 py-2 bg-white text-indigo-700 font-medium rounded-lg shadow-sm hover:bg-gray-100 transition-colors"
                        >
                            Event List
                        </button>
                    )}

                </div>
            </div>
        </nav>
    )
}
