import React, { useState } from 'react';
import { Search, Filter, Package, Tag, TrendingDown } from 'lucide-react';
import { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onCreatePromotion: (productId: string) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onCreatePromotion }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'promotion' && product.hasPromotion) ||
      (filterStatus === 'no-promotion' && !product.hasPromotion);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Produtos da Loja</h2>
          <p className="text-gray-600">Gerencie promoções para seus produtos</p>
        </div>
        <div className="flex items-center space-x-2">
          <Package className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">{filteredProducts.length} produtos</span>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">Todas as categorias</option>
              {categories.slice(1).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">Todos os status</option>
              <option value="promotion">Com promoção</option>
              <option value="no-promotion">Sem promoção</option>
            </select>
            
            <div className="flex items-center space-x-2 text-gray-600">
              <Filter className="w-4 h-4" />
              <span className="text-sm">Filtros</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Produtos */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map(product => {
          const discountPercent = product.hasPromotion 
            ? Math.round(((product.originalPrice - product.currentPrice) / product.originalPrice) * 100)
            : 0;

          return (
            <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 hover:scale-105">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                {product.hasPromotion && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                    <TrendingDown className="w-4 h-4" />
                    <span>{discountPercent}% OFF</span>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.inventory > 20 
                      ? 'bg-green-100 text-green-800' 
                      : product.inventory > 5 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                  }`}>
                    {product.inventory} em estoque
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.category}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">
                        R$ {product.currentPrice.toFixed(2)}
                      </span>
                      {product.hasPromotion && (
                        <span className="text-sm line-through text-gray-500">
                          R$ {product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    {product.hasPromotion && (
                      <p className="text-sm text-green-600 font-medium">
                        Economia: R$ {(product.originalPrice - product.currentPrice).toFixed(2)}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2">
                    {product.hasPromotion ? (
                      <div className="flex items-center space-x-1 text-green-600">
                        <Tag className="w-4 h-4" />
                        <span className="text-sm font-medium">Em promoção</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => onCreatePromotion(product.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-1"
                      >
                        <Tag className="w-4 h-4" />
                        <span>Criar Promoção</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
          <p className="text-gray-600">Tente ajustar os filtros ou termo de busca</p>
        </div>
      )}
    </div>
  );
};