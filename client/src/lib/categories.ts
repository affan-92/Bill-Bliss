import { 
  Home, 
  Zap, 
  Wifi, 
  Smartphone, 
  Tv, 
  Heart, 
  GraduationCap, 
  Car, 
  ShoppingBag, 
  CreditCard,
  Droplet,
  DollarSign,
  type LucideIcon
} from "lucide-react";

export interface Category {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
}

export const categories: Category[] = [
  { id: "utilities", label: "Utilities", icon: Zap, color: "text-yellow-500" },
  { id: "housing", label: "Housing", icon: Home, color: "text-blue-500" },
  { id: "internet", label: "Internet", icon: Wifi, color: "text-cyan-500" },
  { id: "phone", label: "Phone", icon: Smartphone, color: "text-purple-500" },
  { id: "entertainment", label: "Entertainment", icon: Tv, color: "text-pink-500" },
  { id: "health", label: "Health", icon: Heart, color: "text-red-500" },
  { id: "education", label: "Education", icon: GraduationCap, color: "text-indigo-500" },
  { id: "transportation", label: "Transportation", icon: Car, color: "text-orange-500" },
  { id: "shopping", label: "Shopping", icon: ShoppingBag, color: "text-green-500" },
  { id: "insurance", label: "Insurance", icon: CreditCard, color: "text-teal-500" },
  { id: "water", label: "Water", icon: Droplet, color: "text-blue-400" },
  { id: "other", label: "Other", icon: DollarSign, color: "text-gray-500" },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find(cat => cat.id === id);
}

export function getCategoryIcon(categoryId: string) {
  const category = getCategoryById(categoryId);
  return category?.icon || DollarSign;
}

export function getCategoryColor(categoryId: string) {
  const category = getCategoryById(categoryId);
  return category?.color || "text-gray-500";
}
