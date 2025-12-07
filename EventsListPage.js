import React, { useState } from "react";
import { useGetEventsQuery, useDeleteEventMutation } from "../services/api";
import { toast } from "react-toastify";
import EditEventModal from "../components/EditEventModal";
import Navbar from "../components/Navbar";

export default function EventsListPage() {
  const { data: events = [], isLoading } = useGetEventsQuery();
  const [deleteEvent] = useDeleteEventMutation();
  const [editingEvent, setEditingEvent] = useState(null);

  const onDelete = async (id) => {
    try {
      await deleteEvent(id).unwrap();
      toast.success("Event deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showCreateButton />
      <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-xl px-4 sm:px-6 lg:px-8 py-6 mt-6 sm:mt-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">
          Events
        </h2>

        {isLoading ? (
          <p className="text-gray-500">Loading...</p>
        ) : events.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {events.map((ev) => (
              <div
                key={ev._id}
                className="border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h5 className="text-base sm:text-lg font-semibold text-gray-900">
                  {ev.name}
                </h5>
                <p className="text-sm sm:text-base">
                  <span className="font-medium">EventType:</span> {ev.eventType}
                </p>

                <div className="mt-3 space-y-1 text-xs sm:text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Date:</span>{" "}
                    {new Date(ev.eventDate).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="font-medium">Email:</span> {ev.email}
                  </p>
                  <p>
                    <span className="font-medium">Participants:</span>{" "}
                    {ev.participants.join(", ")}
                  </p>
                  {ev.description && (
                    <p className="mt-2 text-gray-600">{ev.description}</p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => onDelete(ev._id)}
                    className="px-3 py-1 text-xs sm:text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setEditingEvent(ev)}
                    className="px-3 py-1 text-xs sm:text-sm border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No events found.</p>
        )}

        {editingEvent && (
          <EditEventModal event={editingEvent} onClose={() => setEditingEvent(null)} />
        )}
      </div>
    </div>
  );
}
