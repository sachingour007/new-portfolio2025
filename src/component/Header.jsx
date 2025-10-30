import { cn } from "../lib/utils";
import { navLinks } from "../constant/data";
import { Link, useNavigate } from "react-router-dom";
import newLogo from "../assets/images/sachin-gour-logo-1.png";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const urlHandler = (id) => {
    const linkObje = navLinks.filter((el) => el.id === id);
    navigate(linkObje[0].link);
  };

  console.log(isDark);

  return (
    <header id="mainHeader" className="fixed top-0 z-20 w-full py-6">
      <div className="wrapper flex items-center justify-between">
        <div className="w-[calc(15%)]">
          <Link to={"/"} className="flex items-center gap-2.5">
            <img src={newLogo} alt="" />
          </Link>
        </div>
        <nav
          className="flex w-[calc(85%-150px)] flex-wrap items-center justify-between"
          id="navbar"
        >
          <div
            className={cn(
              "border-lightGray bg-lightGray dark:bg-black",
              "[box-shadow: 2px 4px 10px 0px rgba(29, 30, 31, 0.06), -60.4px 60.4px 60.4px 0px rgba(255, 255, 255, 0.07) inset, 60.4px -60.4px 60.4px 0px rgba(255, 255, 255, 0.04) inset;] backdrop-blur-sm",
              "w-[calc(70%-150px)] rounded-xl border px-10 py-3.5",
              "border border-white/20 shadow-sm backdrop-blur-lg",
            )}
          >
            <ul className="flex flex-wrap items-center justify-between">
              {navLinks.map(({ id, linkName, link }) => (
                <li
                  key={id}
                  className="text-gray font-helveticaNeuLight font20 cursor-pointer leading-[200%] uppercase dark:text-white"
                  onClick={() => urlHandler(id)}
                >
                  {linkName}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-[30%] text-right">
            {/* <Link>Contact Us</Link> */}
            {/* <button className="ctaBlue ctaBase" >
              dark
            </button> */}
            <div
              onClick={toggleTheme}
              className="bg-lightGray inline-block cursor-pointer rounded-full border border-black p-1 transition-all duration-300 ease-in-out hover:scale-110 active:scale-95 dark:border-white dark:bg-black"
            >
              <div
                className={cn(
                  "transition-transform duration-500 ease-in-out transform-3d",
                  "${isDark !== 'dark' ? 'rotate-0' : 'rotate-180'}",
                )}
              >
                {isDark !== "dark" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="26px"
                    viewBox="0 -960 960 960"
                    width="26px"
                    fill="#4f4f4f"
                    className="transition-all duration-500 ease-in-out"
                  >
                    <path d="M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="26px"
                    viewBox="0 -960 960 960"
                    width="26px"
                    fill="#fff"
                    className="transition-all duration-500 ease-in-out"
                  >
                    <path d="M480-280q-83 0-141.5-58.5T280-480q0-83 58.5-141.5T480-680q83 0 141.5 58.5T680-480q0 83-58.5 141.5T480-280ZM200-440H40v-80h160v80Zm720 0H760v-80h160v80ZM440-760v-160h80v160h-80Zm0 720v-160h80v160h-80ZM256-650l-101-97 57-59 96 100-52 56Zm492 496-97-101 53-55 101 97-57 59Zm-98-550 97-101 59 57-100 96-56-52ZM154-212l101-97 55 53-97 101-59-57Z" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </nav>
        <div className="hidden" id="hamburgerMenu">
          <div className="button_toggle" id="toggle">
            <span className="top"></span>
            <span className="middle"></span>
            <span className="bottom"></span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
