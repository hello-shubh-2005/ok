import { clsx } from 'clsx';

const Tabs = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div>
      <div className="flex border-b border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={clsx(
              'px-4 py-3 font-semibold border-b-2 transition',
              activeTab === tab.id
                ? 'text-blue-600 border-blue-600'
                : 'text-gray-600 border-transparent hover:text-dark'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div>
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default Tabs;