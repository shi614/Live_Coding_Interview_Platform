import { useEffect, useState } from "react";
import { Link } from "react-router";

const Problems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProblems = async () => {
      try {
        const res = await fetch("/api/problems");
        const data = await res.json();
        if (!res.ok) return setError(data.message);
        setProblems(data);
      } catch (err) {
        console.error(err);
        setError("Problems load nahi hui");
      } finally {
        setLoading(false);
      }
    };
    loadProblems();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Problems</h1>
      <ul>
        {problems.map((p) => (
          <li key={p._id}>
            <Link to={`/problems/${p.slug}`}>{p.title}</Link> ({p.difficulty})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Problems;