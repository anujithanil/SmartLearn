function StatsCard({ title, value, icon: Icon }) {
    return (
        <div className="group rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_-20px_rgba(4,52,76,0.45)]">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#5b8092]">
                        {title}
                    </p>

                    <h2 className="mt-3 text-4xl font-bold text-[#04344C]">
                        {value}
                    </h2>
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#04344C] to-[#1d86ad] shadow-lg transition group-hover:scale-110">
                    <Icon className="h-8 w-8 text-white" />
                </div>
            </div>
        </div>
    );
}

export default StatsCard;