import { useState, useEffect } from 'react';
import { shopifyService, ShopifyProduct, ShopifyPriceRule } from '../services/shopifyApi';
import { Product, Promotion } from '../types';

export const useShopify = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      setIsLoading(true);
      const connected = await shopifyService.testConnection();
      setIsConnected(connected);
      setError(null);
    } catch (err) {
      setError('Falha ao conectar com a Shopify');
      setIsConnected(false);
    } finally {
      setIsLoading(false);
    }
  };

  const loadProducts = async (): Promise<Product[]> => {
    try {
      const shopifyProducts = await shopifyService.getProducts();
      return shopifyProducts.map(transformShopifyProduct);
    } catch (err) {
      setError('Falha ao carregar produtos');
      throw err;
    }
  };

  const loadPromotions = async (): Promise<Promotion[]> => {
    try {
      const priceRules = await shopifyService.getPriceRules();
      return priceRules.map(transformPriceRuleToPromotion);
    } catch (err) {
      setError('Falha ao carregar promoções');
      throw err;
    }
  };

  const createPromotion = async (promotion: Omit<Promotion, 'id' | 'usageCount' | 'createdAt'>): Promise<Promotion> => {
    try {
      const priceRule = transformPromotionToPriceRule(promotion);
      const createdPriceRule = await shopifyService.createPriceRule(priceRule);
      
      // Criar código de desconto automático
      const discountCode = await shopifyService.createDiscountCode(
        createdPriceRule.id!,
        `AUTO_${Date.now()}`
      );

      return transformPriceRuleToPromotion(createdPriceRule);
    } catch (err) {
      setError('Falha ao criar promoção');
      throw err;
    }
  };

  const updatePromotion = async (promotionId: string, updates: Partial<Promotion>): Promise<Promotion> => {
    try {
      const priceRuleId = parseInt(promotionId);
      const priceRuleUpdates = transformPromotionToPriceRule(updates as any);
      const updatedPriceRule = await shopifyService.updatePriceRule(priceRuleId, priceRuleUpdates);
      return transformPriceRuleToPromotion(updatedPriceRule);
    } catch (err) {
      setError('Falha ao atualizar promoção');
      throw err;
    }
  };

  const deletePromotion = async (promotionId: string): Promise<void> => {
    try {
      const priceRuleId = parseInt(promotionId);
      await shopifyService.deletePriceRule(priceRuleId);
    } catch (err) {
      setError('Falha ao deletar promoção');
      throw err;
    }
  };

  return {
    isConnected,
    isLoading,
    error,
    checkConnection,
    loadProducts,
    loadPromotions,
    createPromotion,
    updatePromotion,
    deletePromotion
  };
};

// Funções de transformação
const transformShopifyProduct = (shopifyProduct: ShopifyProduct): Product => {
  const variant = shopifyProduct.variants[0];
  const originalPrice = parseFloat(variant.price);
  const compareAtPrice = variant.compare_at_price ? parseFloat(variant.compare_at_price) : null;
  
  return {
    id: shopifyProduct.id.toString(),
    name: shopifyProduct.title,
    originalPrice: compareAtPrice || originalPrice,
    currentPrice: originalPrice,
    image: shopifyProduct.image?.src || 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: shopifyProduct.product_type || 'Geral',
    inventory: variant.inventory_quantity || 0,
    hasPromotion: !!compareAtPrice,
    promotionId: compareAtPrice ? `promo-${shopifyProduct.id}` : undefined
  };
};

const transformPriceRuleToPromotion = (priceRule: ShopifyPriceRule): Promotion => {
  return {
    id: priceRule.id!.toString(),
    name: priceRule.title,
    type: priceRule.value_type === 'percentage' ? 'percentage' : 'fixed',
    value: parseFloat(priceRule.value),
    productIds: priceRule.entitled_product_ids?.map(id => id.toString()) || [],
    startDate: priceRule.starts_at,
    endDate: priceRule.ends_at || '',
    isActive: true,
    usageCount: 0,
    maxUsage: priceRule.usage_limit,
    minPurchase: priceRule.prerequisite_subtotal_range?.greater_than_or_equal_to 
      ? parseFloat(priceRule.prerequisite_subtotal_range.greater_than_or_equal_to) 
      : undefined,
    description: `Promoção ${priceRule.value_type === 'percentage' ? priceRule.value + '%' : 'R$ ' + priceRule.value} de desconto`,
    createdAt: new Date().toISOString()
  };
};

const transformPromotionToPriceRule = (promotion: Promotion | Partial<Promotion>): ShopifyPriceRule => {
  return {
    title: promotion.name || '',
    target_type: 'line_item',
    target_selection: 'entitled',
    allocation_method: 'across',
    value_type: promotion.type === 'percentage' ? 'percentage' : 'fixed_amount',
    value: promotion.value?.toString() || '0',
    customer_selection: 'all',
    starts_at: promotion.startDate || new Date().toISOString(),
    ends_at: promotion.endDate,
    usage_limit: promotion.maxUsage,
    prerequisite_subtotal_range: promotion.minPurchase ? {
      greater_than_or_equal_to: promotion.minPurchase.toString()
    } : undefined,
    entitled_product_ids: promotion.productIds?.map(id => parseInt(id))
  };
};