import React, { useEffect, useState } from "react";

export default function Students() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => {
        if (!res.ok) throw new Error("Network response not ok");
        return res.json();
      })
      .then(d => { setData(d.users); setLoading(false); })
      .catch(() => { setError("Error loading data"); setLoading(false); });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {data.map(s => (
        <div key={s.id} className="p-4 border rounded-lg shadow">
          <h2>{s.firstName} {s.lastName}</h2>
          <p>Age: {s.age}</p>
          <p>Email: {s.email}</p>
        </div>
      ))}
    </div>
  );
}
