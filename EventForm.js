
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

export default function EventForm({
  schema,
  defaultValues,
  onSubmit,
  submitLabel = "Submit",
  isLoading = false,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues,
    mode: "onChange",
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input
          {...register("name")}
          className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter name"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          {...register("email")}
          className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter email"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Event Type</label>
        <select
          {...register("eventType")}
          className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Select one</option>
          <option value="Workshop">Workshop</option>
          <option value="Seminar">Seminar</option>
          <option value="Conference">Conference</option>
        </select>
        {errors.eventType && <p className="text-red-500 text-xs mt-1">{errors.eventType.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Participants</label>
        <select
          multiple
          {...register("participants")}
          className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 h-28 text-sm focus:ring-2 focus:ring-indigo-500"
        >
          {["John", "Jane", "Doe", "Alice", "Bob"].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {errors.participants && <p className="text-red-500 text-xs mt-1">{errors.participants.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Event Date</label>
        <input
          type="date"
          {...register("eventDate")}
          className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
        />
        {errors.eventDate && <p className="text-red-500 text-xs mt-1">{errors.eventDate.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          {...register("description")}
          className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 min-h-[90px] text-sm focus:ring-2 focus:ring-indigo-500"
          placeholder="Description"
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting || isLoading || !isDirty}
          className={`px-4 py-2 rounded-lg text-white transition-colors ${isSubmitting || isLoading || !isDirty
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
            }`}
        >
          {isSubmitting || isLoading ? "Submitting..." : submitLabel}
        </button>
      </div>
    </form>
  )
}


