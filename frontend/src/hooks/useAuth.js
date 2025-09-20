import { useEffect, useState } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (error) {
        console.error("Error parsing user from localStorage", error);
        localStorage.removeItem("user"); // optional: cleanup corrupt data
      }
    }
  }, []);

  return user;
};
