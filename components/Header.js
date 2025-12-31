import { useEffect, useState } from "react";

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/current_user/", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated !== false) setUser(data);
      });
  }, []);

  return (
    <div>
      {user ? (
        <div>
          <span>Welcome, {user.first_name}</span>
          <a href="http://localhost:8000/logout/">Logout</a>
        </div>
      ) : (
        <div>
          <a href="http://localhost:8000/login/">Login</a>
          <a href="http://localhost:8000/register/">Register</a>
        </div>
      )}
    </div>
  );
}
