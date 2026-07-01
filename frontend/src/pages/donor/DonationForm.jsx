import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  createDonation,
  getDonationById,
  updateDonation,
} from "../../services/donationService";

const initialForm = {
  title: "",
  description: "",
  category: "",
  quantity: "",
  expirationDate: "",
};

const DonationForm = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);

  const [loading, setLoading] = useState(!!id);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchDonation = async () => {
      try {
        const data = await getDonationById(id);
        const donation = data.donation;

        setForm({
          title: donation.title,
          description: donation.description,
          category: donation.category,
          quantity: donation.quantity,
          expirationDate: donation.expirationDate.slice(0, 10),
        });
      } catch (err) {
        console.error(err);
        setError("Impossible de charger le don.");
      } finally {
        setLoading(false);
      }
    };

    fetchDonation();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      if (id) {
        await updateDonation(id, form);
      } else {
        await createDonation(form);
      }

      navigate("/donor/donations");
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">

      <h1 className="text-3xl font-bold mb-8">
        {id ? "Edit donation" : "New donation"}
      </h1>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-100 text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* title */}

        <div>

          <label className="block mb-2 font-medium">
            Title
          </label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

        </div>

        {/* Description */}

        <div>

          <label className="block mb-2 font-medium">
            Description
          </label>

          <textarea
            rows="5"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

        </div>

        {/* Category */}

        <div>

          <label className="block mb-2 font-medium">
            Category
          </label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">-- Choose a category --</option>
            <option value="Drinks">Beverages</option>
            <option value="Bakery">Bakery</option>
            <option value="Cereal">Cereal</option>
            <option value="Dairy">Dairy Products</option>
            <option value="Fruits">Fruits</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Prepared Meals">Prepared Meals</option>
            <option value="Other">Other</option>

          </select>

        </div>

        {/* Quantity */}

        <div>

          <label className="block mb-2 font-medium">
            Quantity
          </label>

          <input
            type="number"
            min="1"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

        </div>

        {/* Date */}

        <div>

          <label className="block mb-2 font-medium">
            Expiration date
          </label>

          <input
            type="date"
            name="expirationDate"
            value={form.expirationDate}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() => navigate("/donor/donations")}
            className="px-5 py-3 rounded-lg border"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-400"
          >
            {saving
              ? "Saving..."
              : id
                ? "Update"
                : "Create donation"}
          </button>

        </div>

      </form>

    </div>
  );
};

export default DonationForm;