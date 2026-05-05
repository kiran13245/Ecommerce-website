// Header.jsx
import Navigations from "./Navigations";
import Profile from "./Profile";
import SearchAppBar from "./Search";
const Header = () => {
  return (
    <header
      dir="ltr"
      className="fixed inset-x-0 top-0 z-50 bg-white shadow-md border-b border-gray-200"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center sm:px-8 px-4 py-3 min-h-[72px]">
        <div />
        <div className="flex justify-center items-center">
          <Navigations />
        </div>
        <div className="flex justify-end items-center gap-4 ml-8 pr-2">
          <SearchAppBar />
          <Profile />
        </div>
      </div>
      <hr className="w-full border-gray-300 md:hidden" />
    </header>
  );
};

export default Header;
