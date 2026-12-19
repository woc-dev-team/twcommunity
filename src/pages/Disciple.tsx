import { useState, useEffect, useRef } from 'react';

// 애니메이션 타입 정의
type AnimationDirection = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale' | 'fade';

type SectionPrefix = 
    | 'title' 
    | 'step1' | 'step2' | 'step3' | 'step4'
    | 'courses-title' 
    | 'part1' | 'part2' | 'part3'
    | 'special-lecture'
    | 'bible-title' | 'bible-left' | 'bible-right' | 'bible-summary'
    | 'doctrine-title' | 'doctrine-left' | 'doctrine-right' | 'doctrine-summary';

type AnimationType = `${SectionPrefix}-${AnimationDirection}`;

const Disciple = () => {
    const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set());
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const target = entry.target as HTMLElement;
                        const animateValue = target.dataset.animate;
                        if (animateValue) setVisibleElements(prev => new Set([...prev, animateValue]))
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        const elements = document.querySelectorAll('[data-animate]');
        if (observerRef.current) elements.forEach(el => observerRef.current!.observe(el));

        return () => {
            if (observerRef.current) observerRef.current.disconnect();
        };
    }, []);

    const getAnimationClass = (animationType: AnimationType): string => {
        const isVisible = visibleElements.has(animationType);
        
        const baseClasses = "transition-all duration-500 ease-out motion-reduce:transition-none";
        
        if (animationType.includes('fade-up')) return `${baseClasses} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;
        if (animationType.includes('fade-down')) return `${baseClasses} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`;
        if (animationType.includes('fade-left')) return `${baseClasses} ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`;
        if (animationType.includes('fade-right')) return `${baseClasses} ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`;
        if (animationType.includes('scale')) return `${baseClasses} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`;
        if (animationType.includes('fade')) return `${baseClasses} ${isVisible ? 'opacity-100' : 'opacity-0'}`;
        
        return baseClasses;
    };

    return (
        <main className="min-h-screen overflow-x-clip bg-[#f3f0e9] text-[#29251f] dark:bg-[#181715] dark:text-[#f1eee8]">
            {/* 섹션 1: 새 가족 정착과정 */}
            <section id="introduction" className="relative bg-[#f7f4ed] py-20 dark:bg-[#1d1b18] sm:py-24">
                <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                    <div className="max-w-6xl mx-auto">
                        <div 
                            className={`text-center mb-12 ${getAnimationClass('title-fade-up')}`}
                            data-animate="title-fade-up"
                        >
                            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#8a6f45] dark:text-[#c6ad7c]">01 / Welcome</p>
                            <h2 className="mb-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.04em] text-[#29251f] dark:text-[#f1eee8]">새 가족 정착과정</h2>
                            <div className="mx-auto mb-6 h-px w-12 bg-[#8a6f45]/60 dark:bg-[#c6ad7c]/60"></div>
                        </div>
                        
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                            {/* 1단계 */}
                            <div 
                                className={`flex flex-col text-center ${getAnimationClass('step1-fade-up')}`}
                                data-animate="step1-fade-up"
                                style={{ transitionDelay: '0.1s' }}
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#8a6f45]/35 bg-[#eee8dc] transition-colors dark:border-[#c6ad7c]/35 dark:bg-[#332e25]">
                                    <span className="font-serif text-xl text-[#8a6f45] dark:text-[#c6ad7c]">01</span>
                                </div>
                                <div className="flex-1 rounded-2xl border border-[#ded8cd] bg-white/75 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <h3 className="mb-2 text-base font-semibold leading-relaxed text-[#29251f] dark:text-[#f1eee8]">교회방문 & 새가족 환영</h3>
                                    <p className="text-sm font-medium tracking-wide text-[#8a6f45] dark:text-[#c6ad7c]">등록</p>
                                </div>
                            </div>

                            {/* 2단계 */}
                            <div 
                                className={`flex flex-col text-center ${getAnimationClass('step2-fade-up')}`}
                                data-animate="step2-fade-up"
                                style={{ transitionDelay: '0.2s' }}
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#8a6f45]/35 bg-[#eee8dc] transition-colors dark:border-[#c6ad7c]/35 dark:bg-[#332e25]">
                                    <span className="font-serif text-xl text-[#8a6f45] dark:text-[#c6ad7c]">02</span>
                                </div>
                                <div className="flex-1 rounded-2xl border border-[#ded8cd] bg-white/75 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <h3 className="mb-2 text-base font-semibold leading-relaxed text-[#29251f] dark:text-[#f1eee8]">새가족 소그룹 케어</h3>
                                    <p className="text-sm font-medium tracking-wide text-[#8a6f45] dark:text-[#c6ad7c]">정착</p>
                                </div>
                            </div>

                            {/* 3단계 */}
                            <div 
                                className={`flex flex-col text-center ${getAnimationClass('step3-fade-up')}`}
                                data-animate="step3-fade-up"
                                style={{ transitionDelay: '0.3s' }}
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#8a6f45]/35 bg-[#eee8dc] transition-colors dark:border-[#c6ad7c]/35 dark:bg-[#332e25]">
                                    <span className="font-serif text-xl text-[#8a6f45] dark:text-[#c6ad7c]">03</span>
                                </div>
                                <div className="flex-1 rounded-2xl border border-[#ded8cd] bg-white/75 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <h3 className="mb-2 text-base font-semibold leading-relaxed text-[#29251f] dark:text-[#f1eee8]">새가족 기본 교리반 6주</h3>
                                    <p className="text-sm font-medium tracking-wide text-[#8a6f45] dark:text-[#c6ad7c]">교육</p>
                                </div>
                            </div>

                            {/* 4단계 */}
                            <div 
                                className={`flex flex-col text-center ${getAnimationClass('step4-fade-up')}`}
                                data-animate="step4-fade-up"
                                style={{ transitionDelay: '0.4s' }}
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#8a6f45]/35 bg-[#eee8dc] transition-colors dark:border-[#c6ad7c]/35 dark:bg-[#332e25]">
                                    <span className="font-serif text-xl text-[#8a6f45] dark:text-[#c6ad7c]">04</span>
                                </div>
                                <div className="flex-1 rounded-2xl border border-[#ded8cd] bg-white/75 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <h3 className="mb-2 text-base font-semibold leading-relaxed text-[#29251f] dark:text-[#f1eee8]">소그룹 배치</h3>
                                    <p className="text-sm font-medium tracking-wide text-[#8a6f45] dark:text-[#c6ad7c]">교제</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 섹션 2: 성도 양육훈련 과정 */}
            <section id="courses" className="bg-[#eee9df] py-20 dark:bg-[#211f1b] sm:py-24">
                <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                    <div className="max-w-6xl mx-auto">
                        <div 
                            className={`text-center mb-12 ${getAnimationClass('courses-title-fade-up')}`}
                            data-animate="courses-title-fade-up"
                        >
                            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#8a6f45] dark:text-[#c6ad7c]">02 / Formation</p>
                            <h2 className="mb-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.04em] text-[#29251f] dark:text-[#f1eee8]">성도 양육훈련 과정</h2>
                            <div className="mx-auto mb-6 h-px w-12 bg-[#8a6f45]/60 dark:bg-[#c6ad7c]/60"></div>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
                            {/* Part 1: 구원의 삶 */}
                            <div 
                                className={`flex flex-col text-center ${getAnimationClass('part1-fade-left')}`}
                                data-animate="part1-fade-left"
                                style={{ transitionDelay: '0.1s' }}
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#8a6f45]/35 bg-[#eee8dc] dark:border-[#c6ad7c]/35 dark:bg-[#332e25]">
                                    <span className="font-serif text-xl text-[#8a6f45] dark:text-[#c6ad7c]">01</span>
                                </div>
                                <div className="flex-1 rounded-3xl border border-[#ded8cd] bg-[#faf8f3] p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h3 className="mb-4 text-xl font-semibold text-[#29251f] dark:text-[#f1eee8]">구원의 삶</h3>
                                    <div className="space-y-3">
                                        <div className="rounded-xl border border-[#ded8cd] bg-white/80 p-4 text-center transition-colors hover:border-[#8a6f45]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#c6ad7c]/50">
                                            <h5 className="font-medium text-[#38332b] dark:text-[#e8e3d9]">새가족 기본교리반</h5>
                                        </div>
                                        <div className="rounded-xl border border-[#ded8cd] bg-white/80 p-4 text-center transition-colors hover:border-[#8a6f45]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#c6ad7c]/50">
                                            <h5 className="font-medium text-[#38332b] dark:text-[#e8e3d9]">성장반</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Part 2: 성화의 삶 */}
                            <div 
                                className={`flex flex-col text-center ${getAnimationClass('part2-scale')}`}
                                data-animate="part2-scale"
                                style={{ transitionDelay: '0.2s' }}
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#8a6f45]/35 bg-[#eee8dc] dark:border-[#c6ad7c]/35 dark:bg-[#332e25]">
                                    <span className="font-serif text-xl text-[#8a6f45] dark:text-[#c6ad7c]">02</span>
                                </div>
                                <div className="flex-1 rounded-3xl border border-[#ded8cd] bg-[#faf8f3] p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h3 className="mb-4 text-xl font-semibold text-[#29251f] dark:text-[#f1eee8]">성화의 삶</h3>
                                    <div className="space-y-3">
                                        <div className="rounded-xl border border-[#ded8cd] bg-white/80 p-4 transition-colors hover:border-[#8a6f45]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#c6ad7c]/50">
                                            <h5 className="mb-2 text-center font-medium text-[#38332b] dark:text-[#e8e3d9]">Sharing Club</h5>
                                            <div className="space-y-2">
                                                <div className="rounded-lg bg-[#f1ede5] p-2 text-center text-sm text-[#514a3e] transition-colors hover:bg-[#e8e0d1] dark:bg-[#302d27] dark:text-[#d8d0c2] dark:hover:bg-[#3b352b]">북클럽</div>
                                                <div className="rounded-lg bg-[#f1ede5] p-2 text-center text-sm text-[#514a3e] transition-colors hover:bg-[#e8e0d1] dark:bg-[#302d27] dark:text-[#d8d0c2] dark:hover:bg-[#3b352b]">교리반A</div>
                                            </div>
                                        </div>
                                        <div className="rounded-xl border border-[#ded8cd] bg-white/80 p-4 text-center transition-colors hover:border-[#8a6f45]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#c6ad7c]/50">
                                            <h5 className="font-medium text-[#38332b] dark:text-[#e8e3d9]">단기선교반</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Part 3: 제자의 삶 */}
                            <div 
                                className={`flex flex-col text-center ${getAnimationClass('part3-fade-right')}`}
                                data-animate="part3-fade-right"
                                style={{ transitionDelay: '0.3s' }}
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#8a6f45]/35 bg-[#eee8dc] dark:border-[#c6ad7c]/35 dark:bg-[#332e25]">
                                    <span className="font-serif text-xl text-[#8a6f45] dark:text-[#c6ad7c]">03</span>
                                </div>
                                <div className="flex-1 rounded-3xl border border-[#ded8cd] bg-[#faf8f3] p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h3 className="mb-4 text-xl font-semibold text-[#29251f] dark:text-[#f1eee8]">제자의 삶</h3>
                                    <div className="space-y-3">
                                        <div className="rounded-xl border border-[#ded8cd] bg-white/80 p-4 text-center transition-colors hover:border-[#8a6f45]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#c6ad7c]/50">
                                            <h5 className="font-medium text-[#38332b] dark:text-[#e8e3d9]">교리반B</h5>
                                        </div>
                                        <div className="rounded-xl border border-[#ded8cd] bg-white/80 p-4 text-center transition-colors hover:border-[#8a6f45]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#c6ad7c]/50">
                                            <h5 className="font-medium text-[#38332b] dark:text-[#e8e3d9]">리더반</h5>
                                        </div>
                                        <div className="rounded-xl border border-[#ded8cd] bg-white/80 p-4 text-center transition-colors hover:border-[#8a6f45]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#c6ad7c]/50">
                                            <h5 className="font-medium text-[#38332b] dark:text-[#e8e3d9]">직분반</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 오픈 특강 */}
                        <div 
                            className={`mt-12 ${getAnimationClass('special-lecture-fade-up')}`}
                            data-animate="special-lecture-fade-up"
                            style={{ transitionDelay: '0.4s' }}
                        >
                            <div className="rounded-3xl border border-[#ded8cd] bg-[#faf8f3] p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-8">
                                <div className="text-center mb-6">
                                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#8a6f45] dark:text-[#c6ad7c]">Open lecture</p>
                                    <h3 className="mb-2 text-xl font-semibold text-[#29251f] dark:text-[#f1eee8] sm:text-2xl">오픈 특강</h3>
                                    <p className="text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">모든 과정 참여자가 함께하는 특별 강의</p>
                                </div>
                                <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
                                    <div className="flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">01</span>
                                        <span className="text-sm font-medium text-[#514a3e] dark:text-[#d8d0c2]">구원의 삶</span>
                                    </div>
                                    <div className="h-px w-12 bg-[#cfc5b5] dark:bg-white/15 sm:w-8"></div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">02</span>
                                        <span className="text-sm font-medium text-[#514a3e] dark:text-[#d8d0c2]">성화의 삶</span>
                                    </div>
                                    <div className="h-px w-12 bg-[#cfc5b5] dark:bg-white/15 sm:w-8"></div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">03</span>
                                        <span className="text-sm font-medium text-[#514a3e] dark:text-[#d8d0c2]">제자의 삶</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 섹션 3: 성도 성경대학 */}
            <section id="smallgroups" className="bg-[#f7f4ed] py-20 dark:bg-[#1d1b18] sm:py-24">
                <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                    <div className="max-w-6xl mx-auto">
                        <div 
                            className={`text-center mb-12 ${getAnimationClass('bible-title-fade-down')}`}
                            data-animate="bible-title-fade-down"
                        >
                            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#8a6f45] dark:text-[#c6ad7c]">03 / Scripture</p>
                            <h2 className="mb-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.04em] text-[#29251f] dark:text-[#f1eee8]">성도 성경대학</h2>
                            <div className="mx-auto mb-6 h-px w-12 bg-[#8a6f45]/60 dark:bg-[#c6ad7c]/60"></div>
                            <p className="text-base text-[#6e675c] dark:text-[#bdb5a8] sm:text-lg">신구약 성경대학(학기제)</p>
                        </div>

                        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
                            {/* 왼쪽: 학기별 과정 */}
                            <div 
                                className={`space-y-6 ${getAnimationClass('bible-left-fade-right')}`}
                                data-animate="bible-left-fade-right"
                            >
                                {/* 전반기 */}
                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-6 text-left shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8a6f45] dark:text-[#c6ad7c]">First half</p>
                                    <h3 className="mb-2 text-xl font-semibold text-[#29251f] dark:text-[#f1eee8]">구약 성경대학</h3>
                                    <p className="text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">창세기부터 말라기까지</p>
                                </div>

                                {/* 후반기 */}
                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-6 text-left shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8a6f45] dark:text-[#c6ad7c]">Second half</p>
                                    <h3 className="mb-2 text-xl font-semibold text-[#29251f] dark:text-[#f1eee8]">신약 성경대학</h3>
                                    <p className="text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">마태복음부터 요한계시록까지</p>
                                </div>
                            </div>

                            {/* 오른쪽: 상세 정보 */}
                            <div 
                                className={`grid gap-4 sm:grid-cols-2 ${getAnimationClass('bible-right-fade-left')}`}
                                data-animate="bible-right-fade-left"
                                style={{ transitionDelay: '0.2s' }}
                            >
                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        대상
                                    </h4>
                                    <p className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">누구나 참여 가능</p>
                                </div>

                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        일시
                                    </h4>
                                    <p className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">매주 수요일 저녁 격주 모임</p>
                                </div>

                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        교재
                                    </h4>
                                    <p className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">구약 성경대학, 신약 성경대학<br/><span className="text-xs text-[#8b8377] dark:text-[#a39a8b]">(국제제자훈련원)</span></p>
                                </div>

                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        내용
                                    </h4>
                                    <p className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">전반기(구약) + 후반기(신약)</p>
                                </div>
                            </div>
                        </div>

                        {/* 하단 요약 */}
                        <div 
                            className={`mt-8 rounded-3xl border border-[#cfc5b5] bg-[#eae4d8] p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#25231f] sm:mt-10 sm:p-8 ${getAnimationClass('bible-summary-fade-up')}`}
                            data-animate="bible-summary-fade-up"
                            style={{ transitionDelay: '0.4s' }}
                        >
                            <div className="text-center">
                                <h3 className="mb-4 text-lg font-semibold text-[#29251f] dark:text-[#f1eee8] sm:text-xl">1년 과정으로 성경 전체를 학습</h3>
                                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
                                    <div className="flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">39</span>
                                        <span className="text-sm font-medium text-[#514a3e] dark:text-[#d8d0c2]">구약 39권</span>
                                    </div>
                                    <div className="h-px w-8 bg-[#cfc5b5] dark:bg-white/15"></div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">27</span>
                                        <span className="text-sm font-medium text-[#514a3e] dark:text-[#d8d0c2]">신약 27권</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 섹션 4: 성도 교리대학 */}
            <section id="registration" className="bg-[#eee9df] py-20 dark:bg-[#211f1b] sm:py-24">
                <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                    <div className="max-w-6xl mx-auto">
                        <div 
                            className={`text-center mb-12 ${getAnimationClass('doctrine-title-fade-up')}`}
                            data-animate="doctrine-title-fade-up"
                        >
                            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#8a6f45] dark:text-[#c6ad7c]">04 / Doctrine</p>
                            <h2 className="mb-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.04em] text-[#29251f] dark:text-[#f1eee8]">성도 교리대학</h2>
                            <div className="mx-auto mb-6 h-px w-12 bg-[#8a6f45]/60 dark:bg-[#c6ad7c]/60"></div>
                            <p className="text-base text-[#6e675c] dark:text-[#bdb5a8] sm:text-lg">성경 교리 대학(학기제)</p>
                        </div>

                        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                            {/* 왼쪽: 커리큘럼 */}
                            <div 
                                className={`space-y-6 ${getAnimationClass('doctrine-left-fade-right')}`}
                                data-animate="doctrine-left-fade-right"
                            >
                                <div className="text-center mb-8">
                                    <h3 className="mb-2 text-xl font-semibold text-[#29251f] dark:text-[#f1eee8] sm:text-2xl">30주 과정 (1년)</h3>
                                    <p className="text-sm text-[#6e675c] dark:text-[#bdb5a8] sm:text-base">체계적인 교리 학습</p>
                                </div>

                                {/* 1학기 */}
                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-6 text-left shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <div className="mb-5 flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">01</span>
                                        <span className="h-px flex-1 bg-[#ded8cd] dark:bg-white/10"></span>
                                        <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#8a6f45] dark:text-[#c6ad7c]">1학기</span>
                                    </div>
                                    <h3 className="mb-4 text-lg font-semibold text-[#29251f] dark:text-[#f1eee8]">15주 과정</h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="rounded-xl border border-[#ded8cd] bg-[#f7f4ed] p-4 text-center dark:border-white/10 dark:bg-white/[0.03]">
                                            <h5 className="font-medium text-[#514a3e] dark:text-[#d8d0c2]">인간론</h5>
                                        </div>
                                        <div className="rounded-xl border border-[#ded8cd] bg-[#f7f4ed] p-4 text-center dark:border-white/10 dark:bg-white/[0.03]">
                                            <h5 className="font-medium text-[#514a3e] dark:text-[#d8d0c2]">신론</h5>
                                        </div>
                                    </div>
                                </div>

                                {/* 2학기 */}
                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-6 text-left shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e]">
                                    <div className="mb-5 flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">02</span>
                                        <span className="h-px flex-1 bg-[#ded8cd] dark:bg-white/10"></span>
                                        <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#8a6f45] dark:text-[#c6ad7c]">2학기</span>
                                    </div>
                                    <h3 className="mb-4 text-lg font-semibold text-[#29251f] dark:text-[#f1eee8]">15주 과정</h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="rounded-xl border border-[#ded8cd] bg-[#f7f4ed] p-4 text-center dark:border-white/10 dark:bg-white/[0.03]">
                                            <h5 className="font-medium text-[#514a3e] dark:text-[#d8d0c2]">구원론</h5>
                                        </div>
                                        <div className="rounded-xl border border-[#ded8cd] bg-[#f7f4ed] p-4 text-center dark:border-white/10 dark:bg-white/[0.03]">
                                            <h5 className="font-medium text-[#514a3e] dark:text-[#d8d0c2]">종말론</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 오른쪽: 상세 정보 */}
                            <div 
                                className={`space-y-6 ${getAnimationClass('doctrine-right-fade-left')}`}
                                data-animate="doctrine-right-fade-left"
                                style={{ transitionDelay: '0.2s' }}
                            >
                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        대상
                                    </h4>
                                    <p className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">제자반 수료자 이상</p>
                                </div>

                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        일시
                                    </h4>
                                    <p className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">미정</p>
                                </div>

                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        커리큘럼
                                    </h4>
                                    <p className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">30주 (1년 과정)</p>
                                </div>

                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        주교재
                                    </h4>
                                    <div className="ml-5 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">
                                        <p className="mb-2">앤서니 후크마</p>
                                        <p className="text-xs text-[#8b8377] dark:text-[#a39a8b]">(인간론, 구원론, 종말론)</p>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-[#ded8cd] bg-white/75 p-5 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#24221e] sm:p-6">
                                    <h4 className="mb-3 flex items-center text-sm font-semibold text-[#514a3e] dark:text-[#d8d0c2]">
                                        <div className="mr-3 h-1.5 w-1.5 rounded-full bg-[#8a6f45] dark:bg-[#c6ad7c]"></div>
                                        보충교재
                                    </h4>
                                    <div className="ml-5 space-y-1 text-sm leading-6 text-[#6e675c] dark:text-[#bdb5a8]">
                                        <p>루이스 벌코프 (조직신학)</p>
                                        <p>헤르만 바빙크 (개혁교의학)</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 하단 요약 */}
                        <div 
                            className={`mt-8 rounded-3xl border border-[#cfc5b5] bg-[#eae4d8] p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#25231f] sm:mt-10 sm:p-8 ${getAnimationClass('doctrine-summary-fade-up')}`}
                            data-animate="doctrine-summary-fade-up"
                            style={{ transitionDelay: '0.4s' }}
                        >
                            <div className="text-center">
                                <h3 className="mb-4 text-lg font-semibold text-[#29251f] dark:text-[#f1eee8] sm:text-xl">체계적인 조직신학 학습</h3>
                                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
                                    <div className="flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">01</span>
                                        <span className="text-sm font-medium text-[#514a3e] dark:text-[#d8d0c2]">1학기 (15주)</span>
                                    </div>
                                    <div className="h-px w-8 bg-[#cfc5b5] dark:bg-white/15"></div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-serif text-sm text-[#8a6f45] dark:text-[#c6ad7c]">02</span>
                                        <span className="text-sm font-medium text-[#514a3e] dark:text-[#d8d0c2]">2학기 (15주)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Disciple;