import { Link, Outlet } from "react-router-dom";
import logo22 from "./logo22.svg";
import { Input } from "antd";
import useDarkSide from "../pages/useDarkMode";
import Footer from "../pages/Footer";
const { Search } = Input;

const Layout = () => {
  const [theme, toggleTheme] = useDarkSide();
  return (
    <div
      className={`min-h-screen flex flex-col ${
        theme === "dark"
          ? "bg-gray-900 text-gray-100"
          : "bg-gray-100 text-gray-800"
      }`}
    >
      <header
        className={`shadow-md sticky top-0 z-50 ${
          theme === "dark"
            ? "bg-gray-900 text-gray-100"
            : "bg-gray-100 text-gray-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <img src={logo22} alt="Internet Magazin" className="dark:invert h-10 w-auto" />

            <nav className="hidden md:flex gap-6 font-medium">
              <Link to="/">
                <p className="hover:text-blue-600 cursor-pointer">Home</p>
              </Link>
              <Link>
                <p className="hover:text-blue-600 cursor-pointer">Contact</p>
              </Link>
              <Link to="/about">
                <p className="hover:text-blue-600 cursor-pointer">About</p>
              </Link>
              <Link to="/signup">
                <p className="hover:text-blue-600 cursor-pointer">Sign Up</p>
              </Link>
            </nav>
          </div>

          <div className="flex items-center w-[447px] gap-4">
            <Search
              placeholder="What are you looking for?"
              onSearch={null}
              size="middle"
              enterButton
              className="w-64"
            />
            <button className="p-2 rounded-full transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 
                  1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 
                  3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 
                  9-12Z"
                />
              </svg>
              <span className="absolute top-3.5 right-44 bg-red-500 text-white text-xs px-1.5 rounded-full">
                0
              </span>
            </button>
            
            <button className="p-2 rounded-full transition relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 
                  .955.343 1.087.835l.383 1.437M7.5 
                  14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 
                  2.1-4.684 2.924-7.138a60.114 60.114 
                  0 0 0-16.536-1.84M7.5 
                  14.25 5.106 5.272M6 
                  20.25a.75.75 0 1 1-1.5 
                  0 .75.75 0 0 1 1.5 0Zm12.75 
                  0a.75.75 0 1 1-1.5 
                  0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
              <span className="absolute -top-0.5 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
                0
              </span>
            </button>
            <button className="p-2 rounded-full transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>
            </button>
            <button
              onClick={() => {
                toggleTheme();
              }}
              className="p-2 ml-[-10px] rounded-full transition"
            >
              {theme == "light" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <main
        className={`flex-1 bg-gray-50 p-6 ${
          theme === "dark"
            ? "bg-gray-900 text-gray-100"
            : "bg-gray-100 text-black"
        }`}
      >
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;
