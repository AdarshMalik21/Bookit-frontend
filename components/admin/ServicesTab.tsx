"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Service, ServiceCategory, SubmitStatus } from "@/types/index";
import { createService, updateService, deleteService } from "@/lib/api";

interface ServicesTabProps {
  services: Service[];
  onServicesUpdate: (updated: Service[]) => void;
}

interface ServiceFormState {
  name: string;
  description: string;
  duration: string;
  price: string;
  category: ServiceCategory;
  isActive: boolean;
}

const EMPTY_FORM: ServiceFormState = {
  name: "",
  description: "",
  duration: "",
  price: "",
  category: "Personal Training",
  isActive: true,
};

const CATEGORIES: ServiceCategory[] = [
  "Personal Training",
  "Yoga",
  "HIIT",
  "Nutrition Consult",
];

function ServiceForm({
  initial,
  onSubmit,
  onCancel,
  isLoading,
  uploadingImage,
  onImageChange,
  previewImage,
  errorMessage,
  isEditing,
}: {
  initial: ServiceFormState;
  onSubmit: (form: ServiceFormState) => void;
  onCancel: () => void;
  isLoading: boolean;
  uploadingImage: boolean;
  onImageChange: (e: ChangeEvent<HTMLInputElement>) => void;
  previewImage: string;
  errorMessage: string;
  isEditing: boolean;
}) {
  const [form, setForm] = useState<ServiceFormState>(initial);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleIsActiveChange(e: ChangeEvent<HTMLSelectElement>): void {
    setForm((prev) => ({ ...prev, isActive: e.target.value === "true" }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <div className="border border-stone-200 rounded-xl p-6 bg-white flex flex-col gap-4">
      <h3 className="text-sm font-medium text-stone-900">
        {isEditing ? "Edit service" : "Add new service"}
      </h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-600">
              Service name
            </label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              disabled={isLoading}
              placeholder="e.g. Personal Training"
              className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-600">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              disabled={isLoading}
              className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50 bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-stone-600">
            Description
          </label>
          <textarea
            name="description"
            required
            rows={3}
            value={form.description}
            onChange={handleChange}
            disabled={isLoading}
            placeholder="Describe the session..."
            className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:border-emerald-400 disabled:opacity-50"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-600">
              Duration (minutes)
            </label>
            <input
              type="number"
              name="duration"
              required
              min="15"
              value={form.duration}
              onChange={handleChange}
              disabled={isLoading}
              placeholder="e.g. 60"
              className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-600">
              Price (₹)
            </label>
            <input
              type="number"
              name="price"
              required
              min="0"
              value={form.price}
              onChange={handleChange}
              disabled={isLoading}
              placeholder="e.g. 1500"
              className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </div>
        </div>

        {isEditing && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-600">
              Status
            </label>
            <select
              name="isActive"
              value={form.isActive.toString()}
              onChange={handleIsActiveChange}
              disabled={isLoading}
              className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50 bg-white"
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-stone-600">
            Service image
          </label>
          <div className="flex items-center gap-4">
            {previewImage && (
              <img
                src={previewImage}
                alt="Service preview"
                className="w-16 h-16 object-cover rounded-lg border border-stone-200 shrink-0"
              />
            )}
            <label
              className={`cursor-pointer border border-stone-200 text-stone-600 px-4 py-2 rounded-lg text-sm hover:border-stone-400 transition-colors ${
                uploadingImage || isLoading
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              {uploadingImage
                ? "Uploading..."
                : previewImage
                ? "Change image"
                : "Upload image"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onImageChange}
                disabled={uploadingImage || isLoading}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {errorMessage && (
          <p className="text-sm text-red-500">{errorMessage}</p>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isLoading || uploadingImage}
            className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading
              ? "Saving..."
              : isEditing
              ? "Save changes"
              : "Add service"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="border border-stone-200 text-stone-600 px-5 py-2.5 rounded-lg text-sm hover:border-stone-400 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}

export default function ServicesTab({
  services,
  onServicesUpdate,
}: ServicesTabProps) {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [previewImage, setPreviewImage] = useState<string>("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState<boolean>(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  function openAddForm(): void {
    setEditingService(null);
    setPreviewImage("");
    setImageFile(null);
    setErrorMessage("");
    setStatus("idle");
    setShowForm(true);
  }

  function openEditForm(service: Service): void {
    setEditingService(service);
    setPreviewImage(service.image);
    setImageFile(null);
    setErrorMessage("");
    setStatus("idle");
    setShowForm(true);
  }

  function closeForm(): void {
    setShowForm(false);
    setEditingService(null);
    setPreviewImage("");
    setImageFile(null);
    setErrorMessage("");
    setStatus("idle");
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewImage(URL.createObjectURL(file));
    e.target.value = "";
  }

  async function handleSubmit(form: ServiceFormState): Promise<void> {
    setStatus("loading");
    setErrorMessage("");

    const parsedDuration = Number(form.duration);
    const parsedPrice = Number(form.price);

    if (isNaN(parsedDuration) || parsedDuration < 15) {
      setErrorMessage("Duration must be at least 15 minutes");
      setStatus("error");
      return;
    }

    if (isNaN(parsedPrice) || parsedPrice < 0) {
      setErrorMessage("Price must be a valid positive number");
      setStatus("error");
      return;
    }

    if (!editingService && !imageFile) {
      setErrorMessage("Please upload an image for this service");
      setStatus("error");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("duration", String(parsedDuration));
      formData.append("price", String(parsedPrice));
      formData.append("category", form.category);
      formData.append("isActive", String(form.isActive));

      if (imageFile) {
        setUploadingImage(true);
        formData.append("image", imageFile);
      }

      let result: Service;

      if (editingService) {
        const updated = await updateService(editingService._id, formData);
        result = updated as unknown as Service;
        const updatedServices = services.map((s) =>
          s._id === editingService._id ? result : s
        );
        onServicesUpdate(updatedServices);
      } else {
        const created = await createService(formData);
        result = created as unknown as Service;
        onServicesUpdate([result, ...services]);
      }

      setStatus("success");
      closeForm();
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to save service");
      }
      setStatus("error");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleDelete(id: string): Promise<void> {
    setErrorMessage("");
    try {
      await deleteService(id);
      const updatedServices = services.map((s) =>
        s._id === id ? { ...s, isActive: false } : s
      );
      onServicesUpdate(updatedServices);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to deactivate service");
      }
    }
  }

  const isLoading: boolean = status === "loading";

  const initialForm: ServiceFormState = editingService
    ? {
        name: editingService.name,
        description: editingService.description,
        duration: String(editingService.duration),
        price: String(editingService.price),
        category: editingService.category,
        isActive: editingService.isActive,
      }
    : EMPTY_FORM;

  return (
    <div className="flex flex-col gap-6 max-w-3xl">

      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">
          {services.length} service{services.length !== 1 ? "s" : ""}
        </p>
        {!showForm && (
          <button
            onClick={openAddForm}
            className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Add service
          </button>
        )}
      </div>

      {errorMessage && !showForm && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}

      {showForm && (
        <ServiceForm
          initial={initialForm}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          isLoading={isLoading}
          uploadingImage={uploadingImage}
          onImageChange={handleImageChange}
          previewImage={previewImage}
          errorMessage={errorMessage}
          isEditing={editingService !== null}
        />
      )}

      {services.length === 0 ? (
        <p className="text-stone-400 text-sm">
          No services yet. Click Add service to get started.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {services.map((service) => (
            <div
              key={service._id}
              className={`flex items-center gap-4 border rounded-xl p-4 bg-white transition-colors ${
                service.isActive
                  ? "border-stone-100"
                  : "border-stone-100 opacity-50"
              }`}
            >
              <img
                src={service.image}
                alt={service.name}
                className="w-16 h-16 object-cover rounded-lg shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-medium text-stone-900">
                    {service.name}
                  </p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    service.isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-stone-100 text-stone-500"
                  }`}>
                    {service.isActive ? "active" : "inactive"}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5 truncate">
                  {service.description}
                </p>
                <div className="flex items-center gap-3 mt-1 text-xs text-stone-400">
                  <span>{service.duration} mins</span>
                  <span>•</span>
                  <span>₹{service.price.toLocaleString("en-IN")}</span>
                  <span>•</span>
                  <span>{service.category}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => openEditForm(service)}
                  className="text-xs border border-stone-200 text-stone-600 px-3 py-1.5 rounded-lg hover:border-stone-400 transition-colors"
                >
                  Edit
                </button>
                {service.isActive && (
                  <button
                    onClick={() => handleDelete(service._id)}
                    className="text-xs border border-red-200 text-red-500 px-3 py-1.5 rounded-lg hover:border-red-400 transition-colors"
                  >
                    Deactivate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}