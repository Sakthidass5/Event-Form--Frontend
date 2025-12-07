import React from "react";
import EventForm from "../components/EventForm";
import Navbar from "../components/Navbar";
import { useCreateEventMutation } from "../services/api";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";

const createSchema = yup.object({
  name: yup
    .string()
    .min(3, "Name must be at least 3 characters")
    .matches(/^[a-zA-Z0-9 ]*$/, "No special characters allowed")
    .required("Name is required"),
  email: yup.string().email().required(),
  eventType: yup.string().required(),
  participants: yup.array().min(1).required(),
  eventDate: yup.date().required().min(new Date(), "Must be future"),
  description: yup.string().max(500).optional(),
});

export default function CreateEventPage() {
  const [createEvent, { isLoading }] = useCreateEventMutation()
  const navigate = useNavigate()

  const handleCreate = async (data) => {
    try {
      await createEvent(data).unwrap();
      toast.success("Event created successfully!")
      navigate("/events");
    } catch (e) {
      toast.error(e?.data?.error || "Failed to create event")
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showListButton />
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8 mt-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Create Event</h2>
        <EventForm
          schema={createSchema}
          defaultValues={{
            name: "",
            email: "",
            eventType: "",
            participants: [],
            eventDate: "",
            description: "",
          }}
          onSubmit={handleCreate}
          submitLabel="Create Event"
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}
