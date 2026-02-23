import { Link } from 'react-router-dom';
import Card from '../ui/Card';

const StatCard = ({ icon: Icon, title, value, color, action }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 text-blue-100',
    purple: 'from-purple-500 to-purple-600 text-purple-100',
    green: 'from-green-500 to-green-600 text-green-100',
    orange: 'from-orange-500 to-orange-600 text-orange-100',
  };

  return (
    <Link to={action}>
      <Card hover className="bg-gradient-to-br" style={{
        backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`
      }}>
        <div className={`bg-gradient-to-br ${colorClasses[color]} rounded-xl p-4 mb-4 w-fit`}>
          <Icon size={28} />
        </div>
        <h3 className="text-gray-600 text-sm font-semibold mb-1">{title}</h3>
        <p className="text-3xl font-bold text-dark">{value}</p>
        <p className="text-gray-500 text-xs mt-2">View Details →</p>
      </Card>
    </Link>
  );
};

export default StatCard;