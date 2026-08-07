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
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)] px-4 py-10">
            <div className="mx-auto max-w-4xl rounded-[28px] border border-[#B0EDF9]/80 bg-white/90 p-8 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)] backdrop-blur-sm">
                <h1 className="text-3xl font-bold text-[#04344C]">Lecture Summary</h1>
                
                {loading && <p className="mt-6 text-[#5b8092]">Loading summary...</p>}

                {error && <p className="mt-6 text-red-600">{error}</p>}

                {!loading && !error && (
                    <div className="mt-6 rounded-xl border border-[#B0EDF9] bg-[#f7fcfe] p-6">
                        <p className="whitespace-pre-line text-[#04344C]">{summary}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Summary;