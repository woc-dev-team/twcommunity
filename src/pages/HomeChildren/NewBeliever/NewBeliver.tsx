import useMenus from "../../../features/Navbar/useMenus";

const NewBeliever = () => {
  const { languageIndex } = useMenus();

  // 내부 텍스트 데이터 (0: 한국어, 1: 영어)
  const content = [
    {
      welcome: "Welcome",
      title_1: "처음 오신 분께,",
      title_2: "충분히 잘 오셨습니다.",
      desc_1: (
        <>
          더워드교회는 당신의 <span className="font-medium text-black dark:text-white underline underline-offset-4">속도</span>를 존중합니다. <br /><br />
          바로 등록하지 않아도, 신앙 이야기를 억지로 하지 않아도 괜찮습니다. 
          열심을 증명할 필요도 없습니다. 
          그저 조용히 앉아 말씀을 듣는 것, 그것으로 충분한 시작이라 믿기 때문입니다.
        </>
      ),
      quote: "다음 주도, 그 다음 주도 부담 없이 다시 오셔도 됩니다.",
      card_title: "미리 알려드리고 싶은 것",
      items: [
        { title: "등록은 선택입니다", desc: "마음이 머물고 싶을 때 결정하세요." },
        { title: "권유하지 않습니다", desc: "봉사나 헌신에 대한 부담을 드리지 않습니다." },
        { title: "재촉하지 않습니다", desc: "빠른 결단보다 천천히 회복되는 과정을 소중히 여깁니다." }
      ],
      footer: (
        <>
          예배 후 담임목사와 인사는 <span className="font-bold text-black dark:text-white">선택</span>입니다. <br />
          원치 않으시면 편하게 귀가하셔도 좋습니다.
        </>
      )
    },
    {
      welcome: "Welcome",
      title_1: "To our guests,",
      title_2: "We are truly glad you're here.",
      desc_1: (
        <>
          The Word Church respects your <span className="font-medium text-black dark:text-white underline underline-offset-4">pace</span>. <br /><br />
          You don't have to register right away, and there's no pressure to share your faith journey or prove your devotion. 
          We believe that simply sitting quietly and listening to the Word is a perfect place to start.
        </>
      ),
      quote: "Please feel free to visit us again next week, or whenever you feel ready.",
      card_title: "What you can expect",
      items: [
        { title: "Registration is optional", desc: "Take your time until you feel at home." },
        { title: "No obligations", desc: "We do not pressure you into service or commitment." },
        { title: "No rush", desc: "We value a gradual recovery in the Word over a hurried decision." }
      ],
      footer: (
        <>
          Meeting the pastor after service is <span className="font-bold text-black dark:text-white">entirely optional</span>. <br />
          Feel free to head home whenever you wish.
        </>
      )
    }
  ];

  const t = content[languageIndex] || content[0]; // 안전장치로 한국어 기본 설정

  return (
    <section id="newer" className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-5 py-16 text-[#141414] transition-colors duration-300 dark:bg-black text-black dark:text-white sm:px-8 sm:py-20 lg:px-12">
      
      <div className="mb-12 w-full max-w-4xl text-center sm:mb-16">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#6e94c7] dark:text-[#93aec6] sm:text-sm">{t.welcome}</h2>
        <h1 className="text-balance text-[clamp(2rem,5.5vw,4rem)] font-light leading-[1.18] tracking-[-0.035em] text-[#141414] dark:text-[#f4f3f0]">
          {t.title_1} <br />
          <span className="font-semibold decoration-[#6e94c7]/60 underline decoration-1 underline-offset-8 dark:decoration-[#93aec6]/60 sm:underline-offset-[10px]">
            {t.title_2}
          </span>
        </h1>
      </div>

      <div className="grid w-full max-w-5xl grid-cols-1 items-start gap-10 sm:gap-12 c_image:grid-cols-2 c_image:gap-14">
        
        <div className="space-y-6 border-l border-[#6e94c7]/40 pl-5 sm:space-y-8 sm:pl-8 dark:border-[#93aec6]/40">
          <p className="break-keep text-base font-light leading-8 text-zinc-700 dark:text-zinc-300 sm:text-lg sm:leading-9">
            {t.desc_1}
          </p>
          
          <div className="border-t border-black/10 pt-5 dark:border-white/10 sm:pt-6">
            <p className="text-sm italic leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
              "{t.quote}"
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-black/10 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-[#242424] sm:p-8 lg:p-10">
          <h3 className="mb-6 text-lg font-semibold tracking-tight text-[#141414] dark:text-[#f4f3f0] sm:mb-8 sm:text-xl">{t.card_title}</h3>
          
          <ul className="space-y-5 sm:space-y-6">
            {t.items.map((item, index) => (
              <li key={index} className="group">
                <div className="flex flex-col">
                  <span className="text-base font-medium text-zinc-900 transition-colors group-hover:text-[#6e94c7] dark:text-zinc-100 dark:group-hover:text-[#93aec6]">
                    {item.title}
                  </span>
                  <span className="mt-1 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    {item.desc}
                  </span>
                </div>
                {index !== t.items.length - 1 && <div className="mt-5 h-px w-full bg-black/10 dark:bg-white/10 sm:mt-6" />}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-lg border border-[#6e94c7]/20 bg-[#6e94c7]/5 p-4 text-center dark:border-[#93aec6]/20 dark:bg-[#93aec6]/5 sm:mt-10">
            <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {t.footer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewBeliever;