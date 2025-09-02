import axios from 'axios';

const SHOPIFY_API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2024-01';
const SHOPIFY_STORE_URL = import.meta.env.VITE_SHOPIFY_STORE_URL;
const ACCESS_TOKEN = import.meta.env.VITE_SHOPIFY_ACCESS_TOKEN;

if (!SHOPIFY_STORE_URL || !ACCESS_TOKEN) {
  console.warn('Shopify credentials not found. Using mock data.');
}

const shopifyApi = axios.create({
  baseURL: `https://${SHOPIFY_STORE_URL}/admin/api/${SHOPIFY_API_VERSION}`,
  headers: {
    'X-Shopify-Access-Token': ACCESS_TOKEN,
    'Content-Type': 'application/json',
  },
});

export interface ShopifyProduct {
  id: number;
  title: string;
  handle: string;
  body_html: string;
  vendor: string;
  product_type: string;
  created_at: string;
  updated_at: string;
  published_at: string;
  template_suffix: string;
  status: string;
  published_scope: string;
  tags: string;
  admin_graphql_api_id: string;
  variants: ShopifyVariant[];
  options: ShopifyOption[];
  images: ShopifyImage[];
  image: ShopifyImage;
}

export interface ShopifyVariant {
  id: number;
  product_id: number;
  title: string;
  price: string;
  sku: string;
  position: number;
  inventory_policy: string;
  compare_at_price: string | null;
  fulfillment_service: string;
  inventory_management: string;
  option1: string;
  option2: string | null;
  option3: string | null;
  created_at: string;
  updated_at: string;
  taxable: boolean;
  barcode: string;
  grams: number;
  image_id: number | null;
  weight: number;
  weight_unit: string;
  inventory_item_id: number;
  inventory_quantity: number;
  old_inventory_quantity: number;
  requires_shipping: boolean;
  admin_graphql_api_id: string;
}

export interface ShopifyOption {
  id: number;
  product_id: number;
  name: string;
  position: number;
  values: string[];
}

export interface ShopifyImage {
  id: number;
  product_id: number;
  position: number;
  created_at: string;
  updated_at: string;
  alt: string | null;
  width: number;
  height: number;
  src: string;
  variant_ids: number[];
  admin_graphql_api_id: string;
}

export interface ShopifyPriceRule {
  id?: number;
  title: string;
  target_type: 'line_item' | 'shipping_line';
  target_selection: 'all' | 'entitled';
  allocation_method: 'across' | 'each';
  value_type: 'fixed_amount' | 'percentage';
  value: string;
  customer_selection: 'all' | 'prerequisite';
  starts_at: string;
  ends_at?: string;
  usage_limit?: number;
  prerequisite_subtotal_range?: {
    greater_than_or_equal_to: string;
  };
  entitled_product_ids?: number[];
}

export interface ShopifyDiscountCode {
  id?: number;
  price_rule_id: number;
  code: string;
  usage_count?: number;
  created_at?: string;
  updated_at?: string;
}

class ShopifyService {
  async getProducts(limit = 50): Promise<ShopifyProduct[]> {
    try {
      const response = await shopifyApi.get(`/products.json?limit=${limit}`);
      return response.data.products;
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      throw new Error('Falha ao carregar produtos da Shopify');
    }
  }

  async getProduct(productId: number): Promise<ShopifyProduct> {
    try {
      const response = await shopifyApi.get(`/products/${productId}.json`);
      return response.data.product;
    } catch (error) {
      console.error('Erro ao buscar produto:', error);
      throw new Error('Falha ao carregar produto da Shopify');
    }
  }

  async createPriceRule(priceRule: ShopifyPriceRule): Promise<ShopifyPriceRule> {
    try {
      const response = await shopifyApi.post('/price_rules.json', {
        price_rule: priceRule
      });
      return response.data.price_rule;
    } catch (error) {
      console.error('Erro ao criar regra de preço:', error);
      throw new Error('Falha ao criar promoção na Shopify');
    }
  }

  async updatePriceRule(priceRuleId: number, priceRule: Partial<ShopifyPriceRule>): Promise<ShopifyPriceRule> {
    try {
      const response = await shopifyApi.put(`/price_rules/${priceRuleId}.json`, {
        price_rule: priceRule
      });
      return response.data.price_rule;
    } catch (error) {
      console.error('Erro ao atualizar regra de preço:', error);
      throw new Error('Falha ao atualizar promoção na Shopify');
    }
  }

  async deletePriceRule(priceRuleId: number): Promise<void> {
    try {
      await shopifyApi.delete(`/price_rules/${priceRuleId}.json`);
    } catch (error) {
      console.error('Erro ao deletar regra de preço:', error);
      throw new Error('Falha ao deletar promoção na Shopify');
    }
  }

  async getPriceRules(): Promise<ShopifyPriceRule[]> {
    try {
      const response = await shopifyApi.get('/price_rules.json');
      return response.data.price_rules;
    } catch (error) {
      console.error('Erro ao buscar regras de preço:', error);
      throw new Error('Falha ao carregar promoções da Shopify');
    }
  }

  async createDiscountCode(priceRuleId: number, code: string): Promise<ShopifyDiscountCode> {
    try {
      const response = await shopifyApi.post(`/price_rules/${priceRuleId}/discount_codes.json`, {
        discount_code: { code }
      });
      return response.data.discount_code;
    } catch (error) {
      console.error('Erro ao criar código de desconto:', error);
      throw new Error('Falha ao criar código de desconto na Shopify');
    }
  }

  async getDiscountCodes(priceRuleId: number): Promise<ShopifyDiscountCode[]> {
    try {
      const response = await shopifyApi.get(`/price_rules/${priceRuleId}/discount_codes.json`);
      return response.data.discount_codes;
    } catch (error) {
      console.error('Erro ao buscar códigos de desconto:', error);
      throw new Error('Falha ao carregar códigos de desconto da Shopify');
    }
  }

  // Método para testar a conexão
  async testConnection(): Promise<boolean> {
    try {
      await shopifyApi.get('/shop.json');
      return true;
    } catch (error) {
      console.error('Erro na conexão com Shopify:', error);
      return false;
    }
  }
}

export const shopifyService = new ShopifyService();