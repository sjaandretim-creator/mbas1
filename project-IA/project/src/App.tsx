import React, { useState } from 'react';
import { LayoutDashboard, Package, Tag, Plus } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { ProductList } from './components/ProductList';
import { PromotionForm } from './components/PromotionForm';
import { PromotionList } from './components/PromotionList';
import { ShopifyConnection } from './components/ShopifyConnection';
import { useShopify } from './hooks/useShopify';
import { mockProducts, mockPromotions, mockStats } from './data/mockData';
import { Product, Promotion } from './types';

type TabType = 'dashboard' | 'products' | 'promotions';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [promotions, setPromotions] = useState<Promotion[]>(mockPromotions);
  const [isPromotionFormOpen, setIsPromotionFormOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>();
  
  const { 
    isConnected, 
    isLoading, 
    error, 
    checkConnection,
    loadProducts,
    loadPromotions,
    createPromotion: createShopifyPromotion,
    updatePromotion: updateShopifyPromotion,
    deletePromotion: deleteShopifyPromotion
  } = useShopify();

  // Função para carregar dados da Shopify
  const loadShopifyData = async () => {
    if (isConnected) {
      try {
        const [shopifyProducts, shopifyPromotions] = await Promise.all([
          loadProducts(),
          loadPromotions()
        ]);
        setProducts(shopifyProducts);
        setPromotions(shopifyPromotions);
      } catch (error) {
        console.error('Erro ao carregar dados da Shopify:', error);
        // Continuar usando dados mock em caso de erro
      }
    }
  };

  // Carregar dados quando conectar
  React.useEffect(() => {
    if (isConnected) {
      loadShopifyData();
    }
  }, [isConnected]);

  const handleCreatePromotion = (productId?: string) => {
    setSelectedProductId(productId);
    setIsPromotionFormOpen(true);
  };

  const handlePromotionCreated = (promotionData: Omit<Promotion, 'id' | 'usageCount' | 'createdAt'>) => {
    if (isConnected) {
      // Criar promoção na Shopify
      createShopifyPromotion(promotionData)
        .then(newPromotion => {
          setPromotions(prev => [...prev, newPromotion]);
          updateProductsWithPromotion(newPromotion);
        })
        .catch(error => {
          console.error('Erro ao criar promoção na Shopify:', error);
          // Fallback para criação local
          createLocalPromotion(promotionData);
        });
    } else {
      createLocalPromotion(promotionData);
    }
  };

  const createLocalPromotion = (promotionData: Omit<Promotion, 'id' | 'usageCount' | 'createdAt'>) => {
    const newPromotion: Promotion = {
      ...promotionData,
      id: `promo-${Date.now()}`,
      usageCount: 0,
      createdAt: new Date().toISOString()
    };

    setPromotions(prev => [...prev, newPromotion]);
    updateProductsWithPromotion(newPromotion);
  };

  const updateProductsWithPromotion = (promotion: Promotion) => {
    // Update products with promotion
    setProducts(prev => prev.map(product => {
      if (promotion.productIds.includes(product.id)) {
        const discount = promotion.type === 'percentage' 
          ? product.originalPrice * (promotion.value / 100)
          : promotion.value;
        
        return {
          ...product,
          hasPromotion: true,
          promotionId: promotion.id,
          currentPrice: Math.max(0, product.originalPrice - discount)
        };
      }
      return product;
    }));
  };

  const handleTogglePromotion = (promotionId: string) => {
    const promotion = promotions.find(p => p.id === promotionId);
    if (!promotion) return;

    if (isConnected) {
      // Atualizar na Shopify
      updateShopifyPromotion(promotionId, { isActive: !promotion.isActive })
        .then(() => {
          togglePromotionLocally(promotionId);
        })
        .catch(error => {
          console.error('Erro ao atualizar promoção na Shopify:', error);
          // Fallback para atualização local
          togglePromotionLocally(promotionId);
        });
    } else {
      togglePromotionLocally(promotionId);
    }
  };

  const togglePromotionLocally = (promotionId: string) => {
    setPromotions(prev => prev.map(promo => 
      promo.id === promotionId 
        ? { ...promo, isActive: !promo.isActive }
        : promo
    ));

    const promotion = promotions.find(p => p.id === promotionId);
    if (promotion) {
      setProducts(prev => prev.map(product => {
        if (promotion.productIds.includes(product.id)) {
          if (promotion.isActive) {
            // Desativando promoção
            return {
              ...product,
              hasPromotion: false,
              promotionId: undefined,
              currentPrice: product.originalPrice
            };
          } else {
            // Ativando promoção
            const discount = promotion.type === 'percentage' 
              ? product.originalPrice * (promotion.value / 100)
              : promotion.value;
            
            return {
              ...product,
              hasPromotion: true,
              promotionId: promotion.id,
              currentPrice: Math.max(0, product.originalPrice - discount)
            };
          }
        }
        return product;
      }));
    }
  };

  const handleDeletePromotion = (promotionId: string) => {
    if (isConnected) {
      // Deletar na Shopify
      deleteShopifyPromotion(promotionId)
        .then(() => {
          deletePromotionLocally(promotionId);
        })
        .catch(error => {
          console.error('Erro ao deletar promoção na Shopify:', error);
          // Fallback para deleção local
          deletePromotionLocally(promotionId);
        });
    } else {
      deletePromotionLocally(promotionId);
    }
  };

  const deletePromotionLocally = (promotionId: string) => {
    const promotion = promotions.find(p => p.id === promotionId);
    if (promotion) {
      // Remove promotion from products
      setProducts(prev => prev.map(product => {
        if (promotion.productIds.includes(product.id) && product.promotionId === promotionId) {
          return {
            ...product,
            hasPromotion: false,
            promotionId: undefined,
            currentPrice: product.originalPrice
          };
        }
        return product;
      }));
    }

    setPromotions(prev => prev.filter(promo => promo.id !== promotionId));
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Produtos', icon: Package },
    { id: 'promotions', label: 'Promoções', icon: Tag }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <Tag className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">PromoShopify</h1>
              </div>
              
              <nav className="flex space-x-1">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as TabType)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-green-100 text-green-700'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              onClick={() => handleCreatePromotion()}
              className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              <Plus className="w-4 h-4" />
              <span>Nova Promoção</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ShopifyConnection
          isConnected={isConnected}
          isLoading={isLoading}
          error={error}
          onReconnect={checkConnection}
        />
        
        {activeTab === 'dashboard' && <Dashboard stats={mockStats} />}
        {activeTab === 'products' && (
          <ProductList 
            products={products} 
            onCreatePromotion={handleCreatePromotion}
          />
        )}
        {activeTab === 'promotions' && (
          <PromotionList 
            promotions={promotions}
            products={products}
            onTogglePromotion={handleTogglePromotion}
            onDeletePromotion={handleDeletePromotion}
          />
        )}
      </main>

      {/* Promotion Form Modal */}
      <PromotionForm
        isOpen={isPromotionFormOpen}
        onClose={() => {
          setIsPromotionFormOpen(false);
          setSelectedProductId(undefined);
        }}
        products={products}
        selectedProductId={selectedProductId}
        onCreatePromotion={handlePromotionCreated}
      />
    </div>
  );
}

export default App;