import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboard } from "../../services/reservationService";
const Dashboard = () => {
        const [stats, setStats] = useState({
            available: 0,
            reserved: 0,
            completed: 0,
    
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
                    Loading...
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
                title: "Donations available",
                value: stats.available,
                color: "bg-green-500",
    
        },
            {
                title: "Active reservations",
                value: stats.reserved,
                color: "bg-blue-500",
    
        },
            {
                title: "Donations collected",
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
                            View available donations and manage your bookings.
                    </p>
                </div>
                <Link
                        to="/association/donations"
                        className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700"
                    >
                        View available donations
                </Link>
            </div>
            {/* Statistiques */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            {/* Derniers dons */}
            <div className="bg-white rounded-xl shadow">
                    <div className="p-6 border-b">
                        <h2 className="text-xl font-bold">Last donations available</h2>
                </div>
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="text-left p-4">Product</th>
                            <th className="text-left p-4">Quantity</th>
                            <th className="text-left p-4">Donor</th>
                            <th className="text-left p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentDonations.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="4"
                                    className="text-center py-8 text-gray-500"
                                    >
                                        No donations available.
                                </td>
                            </tr>
    
                        ) : (
                                recentDonations.map((donation) => (
                                    <tr
                                        key={donation._id}
                                        className="border-t hover:bg-gray-50"
                                    >
                                        <td className="p-4 font-medium">
                                            {donation.title}
                                    </td>
                                    <td className="p-4">
                                            {donation.quantity}
                                    </td>
                                    <td className="p-4">
                                            {donation.donor?.name}
                                    </td>
                                    <td className="p-4">
                                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                                                Available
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