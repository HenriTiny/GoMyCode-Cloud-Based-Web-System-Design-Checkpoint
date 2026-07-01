import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">

      {/* Logo */}
      <div className="font-bold text-green-600 text-xl">
        FoodShare
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">

        {/* Notification placeholder */}
        <button className="text-gray-500 hover:text-gray-700">
          🔔
        </button>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <span className="text-gray-700 font-medium">
            {user?.name}
          </span>
        </div>

      </div>

    </header>
  );
};

export default Header;