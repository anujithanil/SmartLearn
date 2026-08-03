function StatsCard({ title, value, icon: Icon }) {
    return (
        <div className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100">

            <div className="flex justify-between items-center">

                <div>

                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                        {title}
                    </p>

                    <h2 className="text-4xl font-bold text-gray-800 mt-3">
                        {value}
                    </h2>

                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                    <Icon className="w-8 h-8 text-white" />
                </div>

            </div>

        </div>
    );
}

export default StatsCard;