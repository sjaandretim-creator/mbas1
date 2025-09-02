import React, { useState } from 'react';
import { Edit, Trash2, ToggleLeft, ToggleRight, Calendar, Users, Target, TrendingUp } from 'lucide-react';
import { Promotion, Product } from '../types';

interface PromotionListProps {
  promotions: Promotion[];
  products: Product[];
  onTogglePromotion: (id: string) => void;
  onDeletePromotion: (id: string) => void;
}

export const PromotionList: React.FC<PromotionListProps> = ({
  promotions,
  products,
  onTogglePromotion,
  onDeletePromotion
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const filteredPromotions = promotions.filter(promo => {
    if (filter === 'active') return promo.isActive;
    if (filter === 'inactive') return !promo.isActive;
    return true;
  });

  const getProductNames = (productIds: string[]) => {
    return productIds
      .map(id => products.find(p => p.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getPromotionTypeLabel = (type: string, value: number) => {
    switch (type) {
      case 'percentage':
        return `${value}% de desconto`;
      case 'fixed':
        return `R$ ${value.toFixed(2)} de desconto`;
      case 'bogo':
        return `Leve ${value} Pague 1`;
      default:
        return 'Desconto especial';
    }
  };

  const isPromotionExpired = (endDate: string) => {
    return new Date(endDate) < new Date();
  };

  const getDaysRemaining = (endDate: string) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Promoções Ativas</h2>
          <p className="text-gray-600">Gerencie todas as suas promoções</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="all">Todas</option>
            <option value="active">Ativas</option>
            <option value="inactive">Inativas</option>
          </select>
          
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">{filteredPromotions.length} promoções</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredPromotions.map(promotion => {
          const daysRemaining = getDaysRemaining(promotion.endDate);
          const isExpired = isPromotionExpired(promotion.endDate);
          const usagePercentage = promotion.maxUsage 
            ? (promotion.usageCount / promotion.maxUsage) * 100 
            : 0;

          return (
            <div
              key={promotion.id}
              className={`bg-white rounded-xl shadow-sm border-l-4 p-6 hover:shadow-md transition-all duration-300 ${
                promotion.isActive && !isExpired 
                  ? 'border-green-500' 
                  : isExpired
                    ? 'border-red-500'
                    : 'border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{promotion.name}</h3>
                      <p className="text-gray-600 mt-1">{promotion.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          promotion.isActive && !isExpired
                            ? 'bg-green-100 text-green-800'
                            : isExpired
                              ? 'bg-red-100 text-red-800'
                              : 'bg-gray-100 text-gray-800'
                        }`}>
                          {isExpired ? 'Expirada' : promotion.isActive ? 'Ativa' : 'Inativa'}
                        </span>
                        <span className="text-sm font-medium text-blue-600">
                          {getPromotionTypeLabel(promotion.type, promotion.value)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => onTogglePromotion(promotion.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          promotion.isActive
                            ? 'text-green-600 hover:bg-green-50'
                            : 'text-gray-400 hover:bg-gray-50'
                        }`}
                        title={promotion.isActive ? 'Desativar promoção' : 'Ativar promoção'}
                      >
                        {promotion.isActive ? (
                          <ToggleRight className="w-6 h-6" />
                        ) : (
                          <ToggleLeft className="w-6 h-6" />
                        )}
                      </button>
                      
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit className="w-5 h-5" />
                      </button>
                      
                      <button
                        onClick={() => onDeletePromotion(promotion.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Users className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-600">Usos</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{promotion.usageCount}</p>
                      {promotion.maxUsage && (
                        <p className="text-sm text-gray-500">de {promotion.maxUsage}</p>
                      )}
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-600">Período</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">
                        {formatDate(promotion.startDate)} - {formatDate(promotion.endDate)}
                      </p>
                      <p className={`text-sm mt-1 ${
                        isExpired 
                          ? 'text-red-600' 
                          : daysRemaining <= 7 
                            ? 'text-orange-600' 
                            : 'text-green-600'
                      }`}>
                        {isExpired 
                          ? 'Expirou' 
                          : daysRemaining === 1 
                            ? '1 dia restante'
                            : `${daysRemaining} dias restantes`
                        }
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-600">Performance</span>
                      </div>
                      <p className="text-2xl font-bold text-green-600">
                        {promotion.maxUsage ? `${Math.round(usagePercentage)}%` : '∞'}
                      </p>
                      <p className="text-sm text-gray-500">taxa de uso</p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Target className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-600">Produtos</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {getProductNames(promotion.productIds)}
                      </p>
                      <p className="text-sm text-gray-500">{promotion.productIds.length} produto(s)</p>
                    </div>
                  </div>

                  {/* Progress Bar for Usage */}
                  {promotion.maxUsage && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progresso de uso</span>
                        <span className="text-gray-900 font-medium">
                          {promotion.usageCount} / {promotion.maxUsage}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            usagePercentage >= 90 
                              ? 'bg-red-500' 
                              : usagePercentage >= 70 
                                ? 'bg-yellow-500' 
                                : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPromotions.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm">
          <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma promoção encontrada</h3>
          <p className="text-gray-600">
            {filter === 'all' 
              ? 'Crie sua primeira promoção para começar' 
              : `Não há promoções ${filter === 'active' ? 'ativas' : 'inativas'} no momento`
            }
          </p>
        </div>
      )}
    </div>
  );
};