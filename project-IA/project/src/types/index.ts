export interface Product {
  id: string;
  name: string;
  originalPrice: number;
  currentPrice: number;
  image: string;
  category: string;
  inventory: number;
  hasPromotion: boolean;
  promotionId?: string;
}

export interface Promotion {
  id: string;
  name: string;
  type: 'percentage' | 'fixed' | 'bogo';
  value: number;
  productIds: string[];
  startDate: string;
  endDate: string;
  isActive: boolean;
  usageCount: number;
  maxUsage?: number;
  minPurchase?: number;
  description: string;
  createdAt: string;
}

export interface DashboardStats {
  totalPromotions: number;
  activePromotions: number;
  totalSavings: number;
  productsOnSale: number;
  conversionRate: number;
  avgOrderValue: number;
}