import {
  ClipboardList,
  Droplets,
  Home,
  Paintbrush,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { ServiceCategoryId } from '../types/servicePlan';

interface CategoryIconProps {
  categoryId: ServiceCategoryId;
  className?: string;
}

export function CategoryIcon({ categoryId, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (categoryId) {
    case 'plumbing':
      return <Droplets className={className} aria-hidden="true" />;
    case 'electrical':
      return <Zap className={className} aria-hidden="true" />;
    case 'cleaning':
      return <Home className={className} aria-hidden="true" />;
    case 'ac_repair':
      return <Wind className={className} aria-hidden="true" />;
    case 'appliance_repair':
      return <Wrench className={className} aria-hidden="true" />;
    case 'painting':
      return <Paintbrush className={className} aria-hidden="true" />;
    case 'other':
    default:
      return <ClipboardList className={className} aria-hidden="true" />;
  }
}
