import React from 'react';
import Link from 'next/link';

interface FeatureMenuItem {
  path: string;
  title: string;
}

interface FeatureMenuProps {
  items: FeatureMenuItem[];
}

const FeatureMenu: React.FC<FeatureMenuProps> = ({ items }) => {
  return (
    <nav className="p-4 bg-gray-100 dark:bg-gray-800">
      <ul className="flex flex-col space-y-2">
        {items.map((item, index) => (
          <li key={index}>
            <Link href={item.path} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default FeatureMenu;


