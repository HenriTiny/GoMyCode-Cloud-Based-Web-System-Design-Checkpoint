import { useState } from "react";

const NewDonation = () => {
  const [form, setForm] = useState({
    food: "",
    quantity: "",
    category: "",
    expiry: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form);
  };

  return (
    <div className="max-w-3xl bg-white rounded-xl shadow p-8">

      <h1 className="text-2xl font-bold mb-8">
        Nouveau don
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <input
          name="food"
          placeholder="Nom de l'aliment"
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          name="quantity"
          placeholder="Quantité"
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <select
          name="category"
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        >
          <option>Choisir une catégorie</option>
          <option>Fruits</option>
          <option>Légumes</option>
          <option>Produits laitiers</option>
          <option>Repas préparés</option>
          <option>Boissons</option>
        </select>

        <input
          type="date"
          name="expiry"
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <textarea
          rows={5}
          name="description"
          placeholder="Description..."
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
          Publier le don
        </button>

      </form>

    </div>
  );
};

export default NewDonation;