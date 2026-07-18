import { useAtom } from "jotai";
import { menuToggleAtom, scrollAtom, dropdownAtom } from "../../entities/jotai";
import { useEffect, useRef } from "react";
import { languagePacks } from "../../entities/datas";

const useMenus = () => {
    const [isMenuOn, setIsMenuOn] = useAtom<boolean>(menuToggleAtom);
    const [isScrolled, setIsScrolled] = useAtom<boolean>(scrollAtom);
    const [isDroped, setIsDroped] = useAtom<boolean>(dropdownAtom);
    const languageIndex = 0; // force Korean only
    const dropdownRef = useRef<HTMLDivElement>(null);

    const moveScrollTo = (id: string) => {
        const section = document.getElementById(id);
        if (section) {
            const offset = 80; // Navbar 높이 고려
            const topPosition = section.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: topPosition, behavior: "smooth" });
        }
        setIsMenuOn(false);
    }

    const clickLanguage = (_value: string | null) => {
        // language selection removed; keep no-op for compatibility
        return;
    }

    const startPopUp = (title: string, url: string) => {
        if (confirm(title + languagePacks[0].modal.confirm)) {
            window.open(url, title);
        }
    }

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 15);

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [setIsScrolled])

    return {
        isMenuOn,
        setIsMenuOn,
        isScrolled,
        setIsScrolled,
        isDroped,
        setIsDroped,
        languageIndex,

        dropdownRef,
        moveScrollTo,
        clickLanguage,
        startPopUp
    }
}

export default useMenus;