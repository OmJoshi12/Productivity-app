import React from 'react';

import { UserMenuDropdownItem } from 'frontend/types';

type UserMenuDropdownProps = {
  dropdownOpen: boolean;
  dropdownRef: React.RefObject<HTMLDivElement>;
  setDropdownOpen: (dropdownOpen: boolean) => void;
  userMenuDropdownItems: UserMenuDropdownItem[];
};

const UserMenuDropdown: React.FC<UserMenuDropdownProps> = ({
  dropdownOpen,
  dropdownRef,
  setDropdownOpen,
  userMenuDropdownItems,
}) => (
  <div
    ref={dropdownRef}
    onFocus={() => setDropdownOpen(true)}
    onBlur={() => setDropdownOpen(false)}
    className={`absolute right-0 mt-4 flex w-56 flex-col gap-2 rounded-xl border border-stroke bg-white p-3 shadow-xl dark:border-strokedark dark:bg-boxdark ${
      dropdownOpen === true ? 'block' : 'hidden'
    }`}
  >
    {userMenuDropdownItems.map((item, index) => (
      <button
        key={index}
        className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-black duration-300 ease-in-out hover:bg-gray-100 hover:text-primary dark:text-white dark:hover:bg-meta-4"
        onClick={item.onClick}
      >
        <img
          className="h-5 w-5 fill-current opacity-70"
          src={item.iconPath}
          alt="icon"
        />
        {item.label}
      </button>
    ))}
  </div>
);

export default UserMenuDropdown;
