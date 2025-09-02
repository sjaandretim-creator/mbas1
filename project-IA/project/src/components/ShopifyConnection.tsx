import React, { useState } from 'react';
import { Wifi, WifiOff, Settings, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';

interface ShopifyConnectionProps {
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
  onReconnect: () => void;
}

export const ShopifyConnection: React.FC<ShopifyConnectionProps> = ({
  isConnected,
  isLoading,
  error,
  onReconnect
}) => {
  const [showConfig, setShowConfig] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-lg ${
            isConnected 
              ? 'bg-green-100 text-green-600' 
              : 'bg-red-100 text-red-600'
          }`}>
            {isLoading ? (
              <RefreshCw className="w-6 h-6 animate-spin" />
            ) : isConnected ? (
              <Wifi className="w-6 h-6" />
            ) : (
              <WifiOff className="w-6 h-6" />
            )}
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Conexão Shopify
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              {isConnected ? (
                <>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">Conectado</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-600 font-medium">
                    {error || 'Desconectado'}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onReconnect}
            disabled={isLoading}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Reconectar</span>
          </button>
          
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-blue-700 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors"
          >
            <Settings className="w-4 h-4" />
            <span>Configurar</span>
          </button>
        </div>
      </div>

      {showConfig && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="text-md font-semibold text-gray-900 mb-4">
            Configuração da Integração
          </h4>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-2">Para conectar sua loja Shopify:</p>
                <ol className="list-decimal list-inside space-y-1 ml-4">
                  <li>Acesse o painel administrativo da sua loja Shopify</li>
                  <li>Vá em "Apps" → "Manage private apps" → "Create private app"</li>
                  <li>Configure as permissões necessárias (Products: Read/Write, Price Rules: Read/Write)</li>
                  <li>Copie o Access Token gerado</li>
                  <li>Configure as variáveis de ambiente no arquivo .env</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL da Loja
              </label>
              <input
                type="text"
                placeholder="sua-loja.myshopify.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                defaultValue={import.meta.env.VITE_SHOPIFY_STORE_URL || ''}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Token
              </label>
              <input
                type="password"
                placeholder="shpat_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                defaultValue={import.meta.env.VITE_SHOPIFY_ACCESS_TOKEN || ''}
              />
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800">
                <strong>Importante:</strong> Nunca compartilhe seu Access Token. 
                Configure essas informações no arquivo .env para maior segurança.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};