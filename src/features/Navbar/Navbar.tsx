import NavList from "./NavList";
import { languagePacks } from "../../entities/datas";
import navLogo from "@/assets/images/nav_logo.svg";
import useMenus from "./useMenus";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";

const Navbar = () => {
    const { isScrolled, languageIndex, setIsMenuOn } = useMenus();
    const menus = languagePacks[languageIndex].menu;

    return (
        // shadow-md
        <nav className={`sticky top-0 z-40 bg-white dark:bg-black transition-all duration-500 ease-in-out w-full
            ${isScrolled ? 'transition-shadow shadow-md dark:shadow-gray-900' : 'shadow-none'}`}>
            <div className="w-screen flex items-center justify-between mx-auto p-4">
                {/* 네비게이션 바 로고 */}
                <a href="http://thewordchurch.or.kr" className="flex items-center space-x-3 rtl:space-x-reverse lg:ms-10 transition-all duration-500 ease-in-out w-auto h-auto">
                    <img src={navLogo} alt="대한예수교장로회합동" className="w-9 h-9 xl:w-12 xl:h-12" />
                    <div className="flex flex-col justify-center transition-all duration-500 ease-in-out text-left">
                        <span className="font-sans text-[0.8rem] c_sm:text-[0.75rem] font-medium leading-tight text-gray-500 dark:text-gray-300">
                            LIGHT HOUSE NOWON
                        </span>
                        <span className="font-sans text-[1.8rem] c_sm:text-[1.6rem] font-semibold leading-tight text-gray-900 dark:text-white">
                            THE WORD CHURCH
                        </span>
                    </div>
                </a>

                {/* 메뉴 */}
                <div className="hidden c_md:flex c_md:w-auto c_md:order-1 bg-transparent w-full justify-center ml-auto me-5">
                    <ul className="hover_effect flex font-medium p-4 c_md:p-0 mt-4 border border-gray-100 rounded-lg c_md:space-x-8 rtl:space-x-reverse c_md:flex-row md:mt-0 c_md:border-0 c_md:dark:bg-transparent">
                        {menus.map((menuList, index) => (
                            <NavList
                                key={index}
                                menuText={menuList.text}
                                menuLink={menuList.link}
                            />
                        ))}

                        <Link to={languagePacks[languageIndex].disciple.link} className="block py-2 px-3 c_md:text-lg p-0 c_md:p-4 text-gray-900 rounded-sm dark:text-white dark:hover:text-white md:dark:hover:bg-transparent">
                            {languagePacks[languageIndex].disciple.text}
                        </Link>

                        <Link to={languagePacks[languageIndex].menuBlog.link} className="block py-2 px-3 c_md:text-lg p-0 c_md:p-4 text-gray-900 rounded-sm dark:text-white dark:hover:text-white md:dark:hover:bg-transparent">
                            {languagePacks[languageIndex].menuBlog.text}
                        </Link>

                        <Link to={languagePacks[languageIndex].menuPastorWork.link} className="block py-2 px-3 c_md:text-lg p-0 c_md:p-4 text-gray-900 rounded-sm dark:text-white dark:hover:text-white md:dark:hover:bg-transparent">
                            {languagePacks[languageIndex].menuPastorWork.text}
                        </Link>
                    </ul>
                </div>

                <button
                    type="button"
                    className="c_md:hidden p-2 text-gray-700 dark:text-gray-200"
                    onClick={() => setIsMenuOn(true)}
                    aria-label="Open menu"
                >
                    <Menu size={24} />
                </button>
            </div>
        </nav>
    )
}

export default Navbar;