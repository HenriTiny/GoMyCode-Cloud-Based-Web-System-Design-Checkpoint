import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getDashboard } from "../../services/donationService";

const Dashboard = () => {

    const [stats, setStats] = useState({
        total: 0,
        available: 0,
        reserved: 0,
        completed: 0,
        cancelled: 0,
    });

    const [recentDonations, setRecentDonations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const dashboard = await getDashboard();

                setStats(dashboard.stats);

                setRecentDonations(dashboard.recentDonations);

            } catch (err) {

                console.error(err);

                setError("Impossible de charger le tableau de bord.");

            } finally {

                setLoading(false);

            }

        };

        fetchDashboard();

    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">Loading...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg">
                {error}
            </div>
        );
    }

    const statsCards = [
        {
            title: "Total donations",
            value: stats.total,
            color: "bg-blue-500",
        },
        {
            title: "Available",
            value: stats.available,
            color: "bg-green-500",
        },
        {
            title: "Reserved",
            value: stats.reserved,
            color: "bg-yellow-500",
        },
        {
            title: "Completed",
            value: stats.completed,
            color: "bg-purple-500",
        },
    ];

    return (
        <div className="space-y-8">

            <div className="flex justify-between items-center">

                <div>
                    <h1 className="text-3xl font-bold">
                        Dashboard
                    </h1>

                    <p className="text-gray-500">
                        Welcome to your donor space.
                    </p>
                </div>

                <Link
                    to="/donor/new"
                    className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700"
                >
                    New donation
                </Link>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                {statsCards.map((card) => (

                    <div
                        key={card.title}
                        className="bg-white rounded-xl shadow p-6"
                    >

                        <div
                            className={`w-12 h-12 rounded-full ${card.color} mb-4`}
                        />

                        <h3 className="text-gray-500">
                            {card.title}
                        </h3>

                        <p className="text-3xl font-bold">
                            {card.value}
                        </p>

                    </div>

                ))}

            </div>

            <div className="bg-white rounded-xl shadow">

                <div className="p-6 border-b">

                    <h2 className="text-xl font-bold">
                        Last donation
                    </h2>

                </div>

                <table className="w-full">

                    <thead className="bg-gray-50">

                        <tr>

                            <th className="text-left p-4">
                                Product
                            </th>

                            <th className="text-left p-4">
                                Quantity
                            </th>

                            <th className="text-left p-4">
                                Statut
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {recentDonations.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="3"
                                    className="text-center py-8 text-gray-500"
                                >
                                    Aucun don trouvé.
                                </td>

                            </tr>

                        ) : (

                            recentDonations.map((donation) => (

                                <tr
                                    key={donation._id}
                                    className="border-t"
                                >

                                    <td className="p-4">
                                        {donation.title}
                                    </td>

                                    <td className="p-4">
                                        {donation.quantity}
                                    </td>

                                    <td className="p-4">

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm
                                                ${donation.status === "Available"
                                                    ? "bg-green-100 text-green-700"
                                                    : donation.status === "Reserved"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : donation.status === "Completed"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {donation.status}
                                        </span>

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

export default Dashboard;