import { Users, Video, Hash, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function MyClassCard({ id, name, Students, Videos, code }) {
    const navigate = useNavigate();

    return (
        <div className="group bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
            
           
            <div className="p-6">
                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-800 mb-5 truncate">
                    {name}
                </h2>

                {/* Stats */}
                <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-600">
                        <div className="p-2 bg-violet-100 rounded-lg">
                            <Users size={18} className="text-blue-600" />
                        </div>
                        <span className="font-medium">
                            {Students} Student{Students !== 1 && "s"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-600">
                        <div className="p-2 bg-pink-100 rounded-lg">
                            <Video size={18} className="text-pink-600" />
                        </div>
                        <span className="font-medium">
                            {Videos} Video{Videos !== 1 && "s"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-600">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <Hash size={18} className="text-blue-600" />
                        </div>

                        <span className="font-mono font-semibold tracking-wider">
                            {code}
                        </span>
                    </div>
                </div>
                
                {/* Button */}
               
                <button
                    onClick={() => navigate(`/class/${id}`)}
                    className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-3 text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                    View Class
                    <ArrowRight size={18} />
                </button>
            </div>
        </div>
    );
}

export default MyClassCard;