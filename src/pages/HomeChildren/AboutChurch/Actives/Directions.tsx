import NaverMaps from "../../../../features/NaverMaps/NaverMaps";

const Directions = ({ title }: { title: string }) => {
    return (
        <article className="flex min-w-0 flex-col rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#242424] sm:p-6">
            <header className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
                <div>
                    <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#6e94c7] dark:text-[#93aec6]">
                        01 / Location
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-[#141414] dark:text-[#f4f3f0] sm:text-2xl">
                        {title}
                    </h3>
                </div>
                <span aria-hidden="true" className="mb-1 h-px w-10 shrink-0 bg-[#6e94c7]/60 dark:bg-[#93aec6]/60" />
            </header>
            <div id="maps-buffer" className="h-[25rem] w-full overflow-hidden rounded-xl border border-black/10 bg-zinc-100 dark:border-white/10 dark:bg-zinc-800">
                <NaverMaps className="z-30 h-full min-h-[400px] w-full overflow-hidden font-lg" />
            </div>
        </article>
    );
};

export default Directions;