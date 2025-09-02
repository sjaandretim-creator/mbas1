import React from 'react';
import { TrendingUp, Tag, DollarSign, ShoppingBag, Target, BarChart3 } from 'lucide-react';
import { DashboardStats } from '../types';

interface DashboardProps {
  stats: DashboardStats;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const statCards = [
    {
      title: 'Promoções Ativas',
      value: stats.activePromotions,
      total: stats.totalPromotions,
      icon: Tag,
      color: 'bg-green-50 text-green-600',
      borderColor: 'border-green-200'
    },
    {
      title: 'Economia Total Gerada',
      value: `R$ ${stats.totalSavings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'bg-blue-50 text-blue-600',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Produtos em Promoção',
      value: stats.productsOnSale,
      icon: ShoppingBag,
      color: 'bg-orange-50 text-orange-600',
      borderColor: 'border-orange-200'
    },
    {
      title: 'Taxa de Conversão',
      value: `${stats.conversionRate}%`,
      icon: Target,
      color: 'bg-purple-50 text-purple-600',
      borderColor: 'border-purple-200'
    },
    {
      title: 'Ticket Médio',
      value: `R$ ${stats.avgOrderValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      icon: BarChart3,
      color: 'bg-teal-50 text-teal-600',
      borderColor: 'border-teal-200'
    },
    {
      title: 'Crescimento Mensal',
      value: '+18.2%',
      icon: TrendingUp,
      color: 'bg-emerald-50 text-emerald-600',
      borderColor: 'border-emerald-200'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard de Promoções</h1>
          <p className="text-gray-600 mt-2">Gerencie e monitore suas promoções em tempo real</p>
        </div>
        <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-700 font-medium">Sistema Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${card.borderColor} hover:shadow-md transition-all duration-300 hover:scale-105`}
            >
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                    {card.total && (
                      <p className="text-sm text-gray-500">de {card.total}</p>
                    )}
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance das Promoções</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Desconto de Verão</p>
                <p className="text-sm text-gray-600">145 usos • 22% desconto</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">R$ 4.230,50</p>
                <p className="text-sm text-gray-500">economia gerada</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Tech Week</p>
                <p className="text-sm text-gray-600">89 usos • 20% desconto</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">R$ 5.890,25</p>
                <p className="text-sm text-gray-500">economia gerada</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Metas do Mês</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Economia Total</span>
                <span className="text-gray-900 font-medium">R$ 12.450 / R$ 20.000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: '62%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Taxa de Conversão</span>
                <span className="text-gray-900 font-medium">24.8% / 30%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{ width: '83%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Promoções Ativas</span>
                <span className="text-gray-900 font-medium">3 / 5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full transition-all duration-500" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};