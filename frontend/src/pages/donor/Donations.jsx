import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    getMyDonations,
    deleteDonation,
} from "../../services/donationService";

const Donations = () => {

    const [donations, setDonations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Voulez-vous vraiment supprimer ce don ?"
        );
        if (!confirmed) return;
        try {
            await deleteDonation(id);
            setDonations((previous) =>
                previous.filter((donation) => donation._id !== id)
            );
        } catch (err) {
            console.error(err);
            alert("Impossible de supprimer ce don.");
        }
    };

    useEffect(() => {

        const fetchDonations = async () => {

            try {

                const data = await getMyDonations();

                setDonations(data.donations);

            } catch (err) {

                console.error(err);

                setError("Impossible de charger vos dons.");

            } finally {

                setLoading(false);

            }

        };

        fetchDonations();

    }, []);

    const getStatusClass = (status) => {

        switch (status) {

            case "Available":
                return "bg-green-100 text-green-700";

            case "Reserved":
                return "bg-yellow-100 text-yellow-700";

            case "Completed":
                return "bg-blue-100 text-blue-700";

            case "Cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }

    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                Loading...
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-100 text-red-700 border border-red-300 rounded-lg p-4">
                {error}
            </div>
        );
    }

    return (

        <div className="bg-white rounded-xl shadow">

            <div className="flex justify-between items-center p-6 border-b">

                <div>

                    <h1 className="text-2xl font-bold">
                        My donations
                    </h1>

                    <p className="text-gray-500">
                        {donations.length} donation(s)
                    </p>

                </div>

                <Link
                    to="/donor/new"
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                    New donation
                </Link>

            </div>

            {donations.length === 0 ? (

                <div className="text-center py-20">

                    <p className="text-gray-500">
                        You have not yet made any donations.
                    </p>

                </div>

            ) : (

                <table className="w-full">

                    <thead className="bg-gray-50">

                        <tr>

                            <th className="text-left p-4">
                                Product
                            </th>

                            <th className="text-left p-4">
                                Category
                            </th>

                            <th className="text-left p-4">
                                Quantity
                            </th>

                            <th className="text-left p-4">
                                Expiration
                            </th>

                            <th className="text-left p-4">
                                Statut
                            </th>

                            <th className="text-center p-4">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {donations.map((donation) => (

                            <tr
                                key={donation._id}
                                className="border-t hover:bg-gray-50"
                            >

                                <td className="p-4 font-medium">
                                    {donation.title}
                                </td>

                                <td className="p-4">
                                    {donation.category}
                                </td>

                                <td className="p-4">
                                    {donation.quantity}
                                </td>

                                <td className="p-4">
                                    {new Date(donation.expirationDate).toLocaleDateString()}
                                </td>

                                <td className="p-4">

                                    <span
                                        className={`px-3 py-1 rounded-full text-sm ${getStatusClass(donation.status)}`}
                                    >
                                        {donation.status}
                                    </span>

                                </td>

                                <td className="p-4">

                                    <div className="flex justify-center gap-3">

                                        <Link
                                            to={`/donor/edit/${donation._id}`}
                                            className="text-blue-600 hover:underline"
                                            >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(donation._id)}
                                            className="text-red-600 hover:underline"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>

    );

};

export default Donations;