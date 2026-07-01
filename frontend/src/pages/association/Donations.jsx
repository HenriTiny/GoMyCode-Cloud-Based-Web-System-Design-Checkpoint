import { useEffect, useMemo, useState } from "react";
import { getAvailableDonations } from "../../services/donationService";
import { reserveDonation } from "../../services/reservationService";

const Donations = () => {
        const [donations, setDonations] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState("");
        const [search, setSearch] = useState("");
        const [category, setCategory] = useState("");
        useEffect(() => {
            const fetchDonations = async () => {
                try {
                    const data = await getAvailableDonations();
                    setDonations(data.donations);

            } catch (err) {
                    console.error(err);
                    setError("Impossible de charger les dons.");

            } finally {
                    setLoading(false);

            }
        };
        fetchDonations();
    }, []);
    const filteredDonations = useMemo(() => {
        return donations.filter((donation) => {
            const matchesSearch = donation.title
            .toLowerCase()
            .includes(search.toLowerCase());
                const matchesCategory =
            category === "" ||
            donation.category === category;
                return matchesSearch && matchesCategory;
        });
    }, [donations, search, category]);
    const handleReserve = async (id) => {
        const confirmed = window.confirm(
            "Réserver ce don ?"
        );
        if (!confirmed) return;
        try {
            await reserveDonation(id);
            setDonations((previous) =>
                previous.filter((donation) => donation._id !== id)
            );
        } catch (err) {
            console.error(err);
            alert("Impossible de réserver ce don.");
        }
    };
        if (loading) {
            return (
                <div className="flex justify-center py-20">
                        Loading...
                </div>
            );
        }
        if (error) {
            return (
                <div className="bg-red-100 text-red-700 p-4 rounded">
                    {error}
                </div>
            );
        }
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">
                        Donations available
                    </h1>
                    <p className="text-gray-500">
                        View the available donations and reserve them.
                    </p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow flex gap-4">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border rounded-lg p-3 flex-1"
                    />
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border rounded-lg p-3"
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
                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left p-4">Product</th>
                                <th className="text-left p-4">Category</th>
                                <th className="text-left p-4">Donor</th>
                                <th className="text-left p-4">Quantity</th>
                                <th className="text-left p-4">Expiration</th>
                                <th className="text-center p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDonations.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center py-10 text-gray-500"
                                    >
                                        No donations found.
                                    </td>
                                </tr>
                            ) : (
                                filteredDonations.map((donation) => (
                                <tr
                                    key={donation._id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-4 font-medium">{donation.title}</td>
                                    <td className="p-4">{donation.category}</td>
                                    <td className="p-4">{donation.donor?.name}</td>
                                    <td className="p-4">{donation.quantity}</td>
                                    <td className="p-4">
                                        {new Date(
                                            donation.expirationDate
                                        ).toLocaleDateString()}
                                    </td>
                                    <td className="text-center p-4">
                                        <button
                                            onClick={() =>
                                                handleReserve(donation._id)
                                            }
                                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                                            >
                                            Reserve
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };
export default Donations;