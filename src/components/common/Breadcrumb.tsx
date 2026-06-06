import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm py-3">
      <Link
        to="/"
        className="flex items-center text-gray-500 hover:text-emerald-600 transition-colors no-underline"
        aria-label="Go to home page"
      >
        <Home className="w-4 h-4" />
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          {item.to ? (
            <Link
              to={item.to}
              className="text-gray-500 hover:text-emerald-600 transition-colors no-underline"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-900 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
