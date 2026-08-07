import { Video, Eye, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function JoinedClassCard({ id, name, Videos, Watched }) {
    const navigate = useNavigate();

    return (
        <div className="group overflow-hidden rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(4,52,76,0.45)]">
            <div className="p-6">
                <h2 className="mb-5 truncate text-2xl font-bold text-[#04344C]">
                    {name}
                </h2>

                <div className="space-y-3">
                    <div className="flex items-center gap-3 text-[#2f5f75]">
                        <div className="rounded-lg bg-[#B0EDF9] p-2">
                            <Video size={18} className="text-[#04344C]" />
                        </div>
                        <span className="font-medium">
                            {Videos} Video{Videos !== 1 && "s"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-[#2f5f75]">
                        <div className="rounded-lg bg-[#eafcff] p-2">
                            <Eye size={18} className="text-[#04344C]" />
                        </div>
                        <span className="font-medium">
                            {Watched} Watched
                        </span>
                    </div>
                </div>

                <button
                    onClick={() => navigate(`/class/${id}`)}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#04344C] via-[#0b5878] to-[#1d86ad] py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:shadow-lg"
                >
                    View Class
                    <ArrowRight size={18} />
                </button>
            </div>
        </div>
    );
}

export default JoinedClassCard;