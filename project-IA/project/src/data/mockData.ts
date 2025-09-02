import { Product, Promotion, DashboardStats } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Camiseta Premium Cotton',
    originalPrice: 89.90,
    currentPrice: 69.90,
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Roupas',
    inventory: 45,
    hasPromotion: true,
    promotionId: 'promo-1'
  },
  {
    id: '2',
    name: 'Tênis Esportivo Pro',
    originalPrice: 299.90,
    currentPrice: 299.90,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Calçados',
    inventory: 23,
    hasPromotion: false
  },
  {
    id: '3',
    name: 'Jaqueta Jeans Vintage',
    originalPrice: 159.90,
    currentPrice: 119.90,
    image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Roupas',
    inventory: 18,
    hasPromotion: true,
    promotionId: 'promo-2'
  },
  {
    id: '4',
    name: 'Relógio Smart Watch',
    originalPrice: 449.90,
    currentPrice: 359.90,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Eletrônicos',
    inventory: 12,
    hasPromotion: true,
    promotionId: 'promo-3'
  },
  {
    id: '5',
    name: 'Bolsa de Couro Artesanal',
    originalPrice: 199.90,
    currentPrice: 199.90,
    image: 'https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'Acessórios',
    inventory: 8,
    hasPromotion: false
  }
];

export const mockPromotions: Promotion[] = [
  {
    id: 'promo-1',
    name: 'Desconto de Verão - Camisetas',
    type: 'percentage',
    value: 22,
    productIds: ['1'],
    startDate: '2025-01-01',
    endDate: '2025-01-31',
    isActive: true,
    usageCount: 145,
    maxUsage: 500,
    minPurchase: 50,
    description: 'Promoção especial de verão para todas as camisetas da coleção premium',
    createdAt: '2025-01-01T10:00:00Z'
  },
  {
    id: 'promo-2',
    name: 'Liquidação Jaquetas',
    type: 'fixed',
    value: 40,
    productIds: ['3'],
    startDate: '2025-01-15',
    endDate: '2025-02-15',
    isActive: true,
    usageCount: 67,
    description: 'Desconto fixo em jaquetas selecionadas',
    createdAt: '2025-01-15T14:30:00Z'
  },
  {
    id: 'promo-3',
    name: 'Tech Week - Eletrônicos',
    type: 'percentage',
    value: 20,
    productIds: ['4'],
    startDate: '2025-01-10',
    endDate: '2025-01-25',
    isActive: true,
    usageCount: 89,
    maxUsage: 200,
    minPurchase: 300,
    description: 'Semana especial de tecnologia com 20% de desconto',
    createdAt: '2025-01-10T09:15:00Z'
  }
];

export const mockStats: DashboardStats = {
  totalPromotions: 3,
  activePromotions: 3,
  totalSavings: 12450.75,
  productsOnSale: 3,
  conversionRate: 24.8,
  avgOrderValue: 186.90
};