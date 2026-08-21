
export const Footer = () => {
    return (
        <footer className="py-24 flex flex-col gap-8 items-center">
            {/* Button Call to Action */}
            <button className="bg-white text-black font-semibold rounded-full p-3 shadow-lg">Join eatpistakio on Linktree</button>

            {/* Footer Links */}
            <div className="flex flex-col w-xs text-xs font-medium gap-y-1">
                <div className="flex flex-row flex-wrap justify-center">
                    <button>Cookie Preferences</button>
                    <span className="px-1">•</span>
                    <button>Report</button>
                    <span className="px-1">•</span>
                    <button>Privacy</button>
                </div>

                <div className="flex flex-row flex-wrap justify-center">
                    <button>Explore</button>
                    <span className="px-1">•</span>
                    <button>About this account</button>
                    <span className="px-1">•</span>
                    <button>More from Linktree</button>
                </div>
            </div>
        </footer>
    )
}