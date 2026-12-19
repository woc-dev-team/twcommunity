import VideoEmbed from "../../../../features/Video/VideoEmbed";
import { Calendar, BookOpen, Users, Clock, Hand, Car } from "lucide-react";
import { languagePacks } from "../../../../entities/datas";
import useMenus from "../../../../features/Navbar/useMenus";

const ChurchNews = ({title}: {title: string}) => {
    const { languageIndex } = useMenus();

    return (
        <article className="flex min-w-0 flex-col rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#242424] sm:p-6">
            <header className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
                <div>
                    <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#6e94c7] dark:text-[#93aec6]">
                        02 / Community
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-[#141414] dark:text-[#f4f3f0] sm:text-2xl">
                        {title}
                    </h3>
                </div>
                <span aria-hidden="true" className="mb-1 h-px w-10 shrink-0 bg-[#6e94c7]/60 dark:bg-[#93aec6]/60" />
            </header>

            <div className="w-full overflow-hidden rounded-xl border border-black/10 bg-zinc-200 dark:border-white/10 dark:bg-zinc-800">
                <div className="aspect-video">
                    <VideoEmbed
                        className="h-full w-full"
                        url="https://www.youtube.com/playlist?list=PLVELI33TDDSc&index=1&autoplay=1&mute=1"
                        autoplay={true}
                    />
                </div>
            </div>

            <div className="mt-5 space-y-4 sm:mt-6">
                <section className="rounded-xl border border-black/10 bg-[#f4f3f0]/70 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                    <h4 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[#141414] dark:text-[#f4f3f0] sm:text-base">
                        <Calendar className="h-5 w-5 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                        {languagePacks[languageIndex].aboutChurch.news.group.title}
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm font-light leading-6 text-zinc-600 dark:text-zinc-300">
                        <li className="flex items-start gap-2">
                            <Clock className="mt-1 h-4 w-4 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                            <span>{languagePacks[languageIndex].aboutChurch.news.group.p1}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Users className="mt-1 h-4 w-4 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                            <span>{languagePacks[languageIndex].aboutChurch.news.group.p2}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <BookOpen className="mt-1 h-4 w-4 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                            <span>{languagePacks[languageIndex].aboutChurch.news.group.p3}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <BookOpen className="mt-1 h-4 w-4 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                            <span>{languagePacks[languageIndex].aboutChurch.news.group.p4}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Hand className="mt-1 h-4 w-4 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                            <span>{languagePacks[languageIndex].aboutChurch.news.group.p5}</span>
                        </li>
                    </ul>
                </section>

                <section className="rounded-xl border border-black/10 bg-[#f4f3f0]/70 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                    <h4 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[#141414] dark:text-[#f4f3f0] sm:text-base">
                        <Car className="h-5 w-5 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                        {languagePacks[languageIndex].aboutChurch.news.parking.title}
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm font-light leading-6 text-zinc-600 dark:text-zinc-300">
                        <li className="flex items-start gap-2">
                            <Clock className="mt-1 h-4 w-4 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                            <span>{languagePacks[languageIndex].aboutChurch.news.parking.p1}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Clock className="mt-1 h-4 w-4 shrink-0 text-[#6e94c7] dark:text-[#93aec6]" />
                            <span>{languagePacks[languageIndex].aboutChurch.news.parking.p2}</span>
                        </li>
                    </ul>
                </section>
            </div>
        </article>
    )
}

export default ChurchNews;