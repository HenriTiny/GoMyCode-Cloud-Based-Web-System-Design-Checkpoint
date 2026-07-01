import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getUser } from "../../services/userService";
const Profile = () => {
const { user: authUser } = useAuth();
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
    useEffect(() => {
            const fetchUser = async () => {
                try {
                    const data = await getUser(authUser._id);
                    setUser(data);

            } catch (err) {
                    console.error(err);
                    setError("Impossible de charger votre profil.");

            } finally {
                    setLoading(false);

            }
        };
        if (authUser?._id) {
                fetchUser();

        }
    }, [authUser]);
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
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow">
            <div className="p-8 border-b flex items-center gap-6">
                <div
                        className="w-24 h-24 rounded-full bg-green-600 text-white flex items-center justify-center text-4xl font-bold"
                    >
                        {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                        <h1 className="text-3xl font-bold">
                            {user.name}
                    </h1>
                    <p className="text-gray-500">
                            {user.email}
                    </p>
                    <span
                        className="inline-block mt-2 px-3 py-1 rounded-full bg-green-100 text-green-700"
                    >
                            {user.role}
                    </span>
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8 p-8">
                    <div>
                        <h2 className="font-semibold mb-6">
                            Personal information
                    </h2>
                    <div className="space-y-4">
                            <div>
                                <p className="text-gray-500">
                                    Name
                            </p>
                            <p>
                                    {user.name}
                            </p>
                        </div>
                        <div>
                                <p className="text-gray-500">
                                    Email
                            </p>
                            <p>
                                    {user.email}
                            </p>
                        </div>
                        <div>
                                <p className="text-gray-500">
                                    Phone
                            </p>
                            <p>
                                    {user.phone || "-"}
                            </p>
                        </div>
                        <div>
                                <p className="text-gray-500">
                                    Address
                            </p>
                            <p>
                                    {user.address || "-"}
                            </p>
                        </div>
                    </div>
                </div>
                <div>
                        <h2 className="font-semibold mb-6">
                            Account
                    </h2>
                    <div className="space-y-4">
                            <div>
                                <p className="text-gray-500">
                                    Role
                            </p>
                            <p>
                                    {user.role}
                            </p>
                        </div>
                        <div>
                                <p className="text-gray-500">
                                    Verified
                            </p>
                            <p>
                                    {user.isVerified ? "Yes" : "No"}
                            </p>
                        </div>
                        <div>
                                <p className="text-gray-500">
                                    Member since
                            </p>
                            <p>
                                    {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Profile;