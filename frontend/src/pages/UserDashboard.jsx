import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../auth/authContext";

export default function UserDashboard() {
  const { user } = useAuth();

  return (
    <div className="p-10">
      <h2 className="text-xl font-bold text-green-700 mb-4">
        Welcome, {user?.username} 🙌
      </h2>
      <p>Your dashboard is ready for new features!</p>
    </div>
  );
}
