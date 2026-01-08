import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

type SidebarMenuItemProps = {
  iconPath: string;
  path: string;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
};

const SidebarMenuItem: React.FC<SidebarMenuItemProps> = ({
  iconPath,
  path,
  title,
  setIsSidebarOpen,
}) => {
  const location = useLocation();
  const { pathname } = location;

  return (
    <li>
      <NavLink
        to={path}
        className={`group relative flex items-center gap-2.5 rounded-sm px-4 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-primary hover:text-white dark:hover:bg-primary ${
          pathname === path || (path !== '/' && pathname.includes(path))
            ? 'bg-primary text-white'
            : ''
        }`}
        onClick={() => setIsSidebarOpen(false)}
      >
        <img 
          src={iconPath} 
          className={`h-5 w-5 transition-all duration-300 ${pathname === path || (path !== '/' && pathname.includes(path)) ? 'brightness-0 invert' : 'group-hover:brightness-0 group-hover:invert'}`} 
        />
        {title}
      </NavLink>
    </li>
  );
};

export default SidebarMenuItem;
