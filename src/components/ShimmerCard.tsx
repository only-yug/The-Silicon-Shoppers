const ShimmerCard = () => {
    return (
        <div className="w-full h-full min-h-[250px] sm:min-h-[380px] bg-white rounded-xl sm:rounded-3xl shadow-sm sm:shadow-md overflow-hidden flex flex-col animate-pulse relative z-0">
            <div className="h-32 sm:h-64 bg-gray-300 flex-shrink-0"></div>
                <div className="p-3 sm:p-5 flex flex-col flex-grow gap-2 sm:gap-4">
                    <div>
                        <div className="h-2 sm:h-4 bg-gray-200 rounded w-1/3 mb-2 sm:mb-3"></div>
                        <div className="flex flex-col gap-1 sm:gap-2 mb-2 sm:mb-4">
                            <div className="h-3 sm:h-5 bg-gray-300 rounded w-full"></div>
                            <div className="h-3 sm:h-5 bg-gray-300 rounded w-2/3"></div>
                        </div>
                        <div className="h-4 sm:h-6 bg-gray-300 rounded w-1/4"></div>
                    </div>
                    <div className="mt-auto flex gap-2 pt-1 sm:pt-4">
                        <div className="hidden sm:block h-[42px] w-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                        <div className="h-[30px] sm:h-[42px] w-full bg-gray-300 rounded-lg sm:rounded-xl"></div>
                    </div>
            </div>
        </div>
    );
};

export default ShimmerCard;