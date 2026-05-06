import React from 'react';
import Icon from '../ui/Icon';

const Sidebar = () => {
  // En una fase posterior, esto se generará mapeando tus archivos de src/docs/
  const menuItems = ["Prologue", "Getting Started", "OrganicUnit", "PostBoard"];

  return (
    <aside className="w-64 bg-[#282b30] border-r border-gray-700 overflow-y-auto">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item}>
              <button className="flex items-center justify-between w-full px-3 py-2 text-sm text-gray-300 hover:bg-[#36393e] rounded-md transition-colors">
                <span>{item}</span>
                <Icon name="icon-arrow-down" className="w-3 h-3 text-gray-500" />
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;