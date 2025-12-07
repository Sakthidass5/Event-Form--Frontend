import React from "react"
import EventForm from "../components/EventForm"
import { useUpdateEventMutation } from "../services/api"
import { toast } from "react-toastify"
import * as yup from "yup"

const editSchema = yup.object({
  name: yup
    .string()
    .min(3, "Name must be at least 3 characters")
    .matches(/^[a-zA-Z0-9 ]*$/, "No special characters allowed")
    .required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  eventType: yup.string().required("Event type is required"),
  participants: yup.array().min(1, "Select at least one").required("Participants are required"),
  eventDate: yup
    .date()
    .transform((value, originalValue) => (originalValue ? new Date(originalValue) : null))
    .required("Event date is required")
    .min(new Date(), "Event date must be in the future"),
  description: yup.string().max(500, "Max 500 characters").optional(),
});

export default function EditEventModal({ event, onClose }) {
  const [updateEvent, { isLoading }] = useUpdateEventMutation()

  const handleUpdate = async (data) => {
    try {
      await updateEvent({ id: event._id, ...data }).unwrap()
      toast.success("Event updated successfully")
      onClose()
    } catch {
      toast.error("Failed to update event")
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl sm:max-w-lg md:max-w-xl lg:max-w-2xl overflow-y-auto max-h-[90vh]">
        <div className="p-4 sm:p-6 md:p-8">
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
              Edit Event
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 focus:outline-none text-lg sm:text-xl"
            >
              ✕
            </button>
          </div>

          <EventForm
            schema={editSchema}
            defaultValues={{
              name: event.name || "",
              email: event.email || "",
              eventType: event.eventType || "",
              participants: event.participants || [],
              eventDate: event.eventDate ? event.eventDate.split("T")[0] : "",
              description: event.description || "",
            }}
            onSubmit={handleUpdate}
            submitLabel="Save Changes"
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}
