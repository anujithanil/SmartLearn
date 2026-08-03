import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../axios";

function Summary() {
    const { id } = useParams();
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                setLoading(true);
                setError("");
                const res = await api.get(`/lectures/${id}`);
                setSummary(res.data?.summary || "No summary available yet.");
            } catch (err) {
                console.error(err);
                setError(err.response?.data?.message || "Unable to load summary.");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchSummary();
        }
    }, [id]);

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">
            <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-bold text-slate-900">Lecture Summary</h1>
                <p className="mt-2 text-sm text-slate-500">Lecture ID: {id}</p>

                {loading && <p className="mt-6 text-slate-600">Loading summary...</p>}

                {error && <p className="mt-6 text-red-600">{error}</p>}

                {!loading && !error && (
                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
                        <p className="whitespace-pre-line text-slate-700">{summary}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Summary;