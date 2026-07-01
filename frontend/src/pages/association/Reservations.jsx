import { useEffect, useState } from "react";
import {
        getReservations,
        cancelReservation,
        completeReservation,

} from "../../services/reservationService";
const Reservations = () => {
        const [reservations, setReservations] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState("");
        useEffect(() => {
            const fetchReservations = async () => {
                try {
                    const data = await getReservations();
                    setReservations(data);

            } catch (err) {
                    console.error(err);
                    setError("Impossible de charger les réservations.");

            } finally {
                    setLoading(false);

            }
        };
        fetchReservations();
    }, []);
    const handleCancel = async (reservationId) => {
        const confirmed = window.confirm(
            "Cancel this reservation?"
        );
        if (!confirmed) return;
        try {
            await cancelReservation(reservationId);
            setReservations((previous) =>
                previous.map((reservation) =>
                    reservation._id === reservationId
                        ? {
                            ...reservation,
                            status: "Cancelled",
                        }
                    : reservation
                )
            );
        } catch (err) {
            console.error(err);
            alert("It is not possible to cancel the reservation.");
        }
    };
    const handleComplete = async (reservationId) => {
        const confirmed = window.confirm(
            "Confirm receipt?"
        );
        if (!confirmed) return;
        try {
            await completeReservation(reservationId);
            setReservations((previous) =>
                previous.map((reservation) =>
                    reservation._id === reservationId
                        ? {
                            ...reservation,
                            status: "Completed",
                        }
                    : reservation
                )
            );
        } catch (err) {
            console.error(err);
            alert("Unable to confirm receipt.");
        }
    }
    const badgeColor = (status) => {
            switch (status) {
                case "Active":
                    return "bg-green-100 text-green-700";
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
            <div className="bg-white rounded-xl shadow">
                <div className="p-6 border-b">
                    <h1 className="text-2xl font-bold">
                        My reservations
                </h1>
                <p className="text-gray-500 mt-1">
                        {reservations.length} reservation(s)
                </p>
            </div>
            <table className="w-full">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="text-left p-4">Product</th>
                        <th className="text-left p-4">Donor</th>
                        <th className="text-left p-4">Quantity</th>
                        <th className="text-left p-4">Reserved on</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-center p-4">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {reservations.length === 0 ? (
                        <tr>
                            <td
                                colSpan="6"
                                className="text-center py-10 text-gray-500"
                            >
                                No reservations.
                            </td>
                        </tr>
                    ) : (
                            reservations.map((reservation) => (
                                <tr
                                    key={reservation._id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-4 font-medium">
                                        {reservation.donation.title}
                                </td>
                                <td className="p-4">
                                        {reservation.donation.donor.name}
                                </td>
                                <td className="p-4">
                                        {reservation.donation.quantity}
                                </td>
                                <td className="p-4">
                                        {new Date(
                                            reservation.reservedAt
                                    ).toLocaleDateString()}
                                </td>
                                <td className="p-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm ${badgeColor(
                                                reservation.status
                                        )}`}
                                        >
                                            {reservation.status}
                                    </span>
                                </td>
                                <td className="text-center p-4">
                                    {reservation.status === "Active" && (
                                        <button
                                            onClick={() =>
                                                handleCancel(
                                                    reservation._id
                                                )
                                            }
                                            className="text-red-600 hover:underline px-1"
                                            >
                                            Cancel
                                        </button>
                                    )}
                                    {reservation.status === "Active" && (
                                        <button
                                            onClick={() =>
                                                handleComplete(
                                                    reservation._id
                                                )
                                            }
                                            className="text-green-600 hover:underline px-1"
                                            >
                                            Received
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};
export default Reservations;