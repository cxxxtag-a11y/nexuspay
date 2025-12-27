import React, { useState, useEffect, useMemo, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  LayoutDashboard, 
  CreditCard, 
  ShoppingBag, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  LineChart, 
  LogOut, 
  Bell, 
  Search, 
  Menu, 
  X,
  Eye,
  EyeOff,
  AlertTriangle,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  TrendingUp,
  MousePointer2,
  Settings,
  RefreshCw,
  Save,
  Plus,
  Trash2,
  Briefcase
} from 'lucide-react';
import { 
  LineChart as ReLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar
} from 'recharts';

// --- UTILS & MOCK DATA ---

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dateString));
};

const generateSalesData = () => {
  const data = [];
  const now = new Date();
  for (let i = 30; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    data.push({
      date: d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
      faturamento: Math.floor(Math.random() * 5000) + 1200,
      vendas: Math.floor(Math.random() * 50) + 10,
    });
  }
  return data;
};

const MOCK_TRANSACTIONS = Array.from({ length: 15 }).map((_, i) => ({
  id: `TRX-${Math.floor(Math.random() * 1000000)}`,
  customer: ['João Silva', 'Maria Oliveira', 'Pedro Santos', 'Ana Costa', 'Lucas Pereira'][Math.floor(Math.random() * 5)],
  email: `cliente${i}@exemplo.com`,
  amount: Math.floor(Math.random() * 500) + 47,
  status: Math.random() > 0.3 ? 'paid' : Math.random() > 0.5 ? 'pending' : 'failed',
  method: ['PIX', 'Cartão de Crédito', 'Boleto'][Math.floor(Math.random() * 3)],
  date: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
}));

const MOCK_PRODUCTS = [
  { id: 1, name: 'Curso Master Fullstack', price: 997.00, sales: 142, revenue: 141574.00, conversion: '3.2%' },
  { id: 2, name: 'E-book Marketing Digital', price: 47.90, sales: 856, revenue: 41002.40, conversion: '8.5%' },
  { id: 3, name: 'Mentoria Vip (Mensal)', price: 299.00, sales: 54, revenue: 16146.00, conversion: '1.8%' },
];

const MOCK_CAMPAIGNS = [
  { id: 1, name: 'Facebook Ads - Cold Traffic', source: 'Facebook', clicks: 12500, conversions: 312, roi: '240%' },
  { id: 2, name: 'Google Search - Brand', source: 'Google', clicks: 4200, conversions: 450, roi: '450%' },
];

const MOCK_CLIENTS = [
  { id: 1, name: 'João Silva', email: 'joao@gmail.com', status: 'active', spent: 1250.00 },
  { id: 2, name: 'Maria Oliveira', email: 'maria@hotmail.com', status: 'active', spent: 3400.50 },
  { id: 3, name: 'Carlos Souza', email: 'carlos@uol.com.br', status: 'inactive', spent: 0.00 },
];

const MOCK_ACCOUNTS = [
  { id: 1, bank: 'Nubank', name: 'Nubank Pagamentos', agency: '0001', account: '123456-7', color: 'bg-purple-600', active: true },
  { id: 2, bank: 'Inter', name: 'Banco Inter', agency: '0001', account: '987654-3', color: 'bg-orange-500', active: false },
];

// --- GLOBAL CONTEXT ---

const DashboardContext = React.createContext<any>(null);

const DashboardProvider = ({ children }: { children?: React.ReactNode }) => {
  const [data, setData] = useState({
    user: {
      name: 'Admin User',
      email: 'admin@nexus.com',
      initials: 'AD'
    },
    kpis: {
      balance: 14532.40,
      pending: 4250.00,
      todaySales: 1240.50,
      conversion: 4.8
    },
    paymentStats: {
      credit: 65,
      pix: 25,
      boleto: 10
    },
    chartData: generateSalesData(),
    transactions: MOCK_TRANSACTIONS,
    products: MOCK_PRODUCTS,
    campaigns: MOCK_CAMPAIGNS,
    clients: MOCK_CLIENTS,
    bankAccounts: MOCK_ACCOUNTS,
    withdrawHistory: [
        { date: '12/10/2023', amount: 3500.00, bank: 'Banco Inter', status: 'paid' },
        { date: '01/10/2023', amount: 8200.00, bank: 'Nubank', status: 'paid' }
    ]
  });

  const updateKPI = (key: string, value: any) => {
    setData(prev => ({
      ...prev,
      kpis: { ...prev.kpis, [key]: parseFloat(value) || 0 }
    }));
  };

  const updatePaymentStat = (key: string, value: any) => {
    setData(prev => ({
      ...prev,
      paymentStats: { ...prev.paymentStats, [key]: parseInt(value) || 0 }
    }));
  };

  const updateUser = (key: string, value: any) => {
    setData(prev => ({
      ...prev,
      user: { ...prev.user, [key]: value }
    }));
  };

  const addItem = (type: 'products' | 'campaigns' | 'clients' | 'bankAccounts', item: any) => {
    setData(prev => ({
      ...prev,
      [type]: [...prev[type], { ...item, id: Math.random() }]
    }));
  };

  const removeItem = (type: 'products' | 'campaigns' | 'clients' | 'bankAccounts', id: number) => {
    setData(prev => ({
      ...prev,
      [type]: prev[type].filter((i: any) => i.id !== id)
    }));
  };

  const regenerateChart = () => {
    setData(prev => ({
      ...prev,
      chartData: generateSalesData()
    }));
  };

  const performWithdraw = () => {
    if (data.kpis.balance <= 0) return false;
    
    const amount = data.kpis.balance;
    const newHistory = {
        date: new Date().toLocaleDateString('pt-BR'),
        amount: amount,
        bank: data.bankAccounts.find((b:any) => b.active)?.bank || 'Conta Padrão',
        status: 'pending' // pending initially
    };

    setData(prev => ({
        ...prev,
        kpis: { ...prev.kpis, balance: 0 },
        withdrawHistory: [newHistory, ...prev.withdrawHistory]
    }));
    return true;
  };

  return (
    <DashboardContext.Provider value={{ data, setData, updateKPI, updatePaymentStat, updateUser, regenerateChart, addItem, removeItem, performWithdraw }}>
      {children}
    </DashboardContext.Provider>
  );
};

// --- COMPONENTS ---

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    paid: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    failed: 'bg-red-500/10 text-red-400 border-red-500/20',
    processing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    inactive: 'bg-slate-500/10 text-slate-400 border-slate-500/20'
  };

  const labels: Record<string, string> = {
    paid: 'Aprovado',
    pending: 'Pendente',
    failed: 'Recusado',
    processing: 'Processando',
    active: 'Ativo',
    inactive: 'Inativo'
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles.pending}`}>
      {labels[status] || status}
    </span>
  );
};

// --- ADMIN PANEL (HIDDEN) ---

const AdminPanel = () => {
  const { data, updateKPI, updatePaymentStat, updateUser, regenerateChart, addItem, removeItem } = useContext(DashboardContext);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('general'); // general, content, payment

  // Local states for forms
  const [newProduct, setNewProduct] = useState({ name: '', price: '', sales: '', revenue: '' });
  const [newCampaign, setNewCampaign] = useState({ name: '', source: 'Facebook', roi: '' });
  const [newClient, setNewClient] = useState({ name: '', email: '' });
  const [newAccount, setNewAccount] = useState({ bank: 'Nubank', name: '', agency: '', account: '', color: 'bg-purple-600' });

  const handleAddProduct = () => {
    addItem('products', { 
        name: newProduct.name || 'Novo Produto', 
        price: parseFloat(newProduct.price) || 0, 
        sales: parseInt(newProduct.sales) || 0,
        revenue: parseFloat(newProduct.revenue) || 0,
        conversion: '0%'
    });
    setNewProduct({ name: '', price: '', sales: '', revenue: '' });
  };

  const handleAddCampaign = () => {
    addItem('campaigns', {
        name: newCampaign.name || 'Nova Campanha',
        source: newCampaign.source,
        roi: newCampaign.roi || '0%',
        clicks: 0,
        conversions: 0
    });
    setNewCampaign({ name: '', source: 'Facebook', roi: '' });
  };

  const handleAddClient = () => {
      addItem('clients', {
          name: newClient.name || 'Novo Cliente',
          email: newClient.email || 'email@teste.com',
          status: 'active',
          spent: 0
      });
      setNewClient({ name: '', email: '' });
  };

  const handleAddAccount = () => {
      addItem('bankAccounts', {
          ...newAccount,
          active: false
      });
      setNewAccount({ bank: 'Nubank', name: '', agency: '', account: '', color: 'bg-purple-600' });
  }

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50">
         <button 
            onClick={() => setIsOpen(!isOpen)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white p-2 rounded-full border border-slate-700 shadow-lg transition-all"
            title="Painel Admin"
         >
            <Settings className="w-5 h-5" />
         </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end justify-center sm:items-center p-4 animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
             
             {/* Header */}
             <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900 rounded-t-xl z-10">
               <h3 className="text-lg font-bold text-white flex items-center gap-2">
                 <Settings className="w-5 h-5 text-emerald-500" />
                 Painel de Controle
               </h3>
               <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                 <X className="w-5 h-5" />
               </button>
             </div>

             {/* Tabs */}
             <div className="flex border-b border-slate-800 px-4 pt-2">
                <button onClick={() => setActiveTab('general')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'general' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400'}`}>Geral & KPIs</button>
                <button onClick={() => setActiveTab('content')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'content' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400'}`}>Conteúdo (Produtos/Campanhas)</button>
                <button onClick={() => setActiveTab('config')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'config' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400'}`}>Configurações Avançadas</button>
             </div>

             {/* Scrollable Content */}
             <div className="p-6 space-y-8 overflow-y-auto custom-scrollbar flex-1">
               
               {activeTab === 'general' && (
                   <div className="space-y-6">
                        {/* KPI Section */}
                        <div className="space-y-4">
                            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800 pb-2">Métricas Principais</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                <label className="block text-slate-400 text-xs mb-1">Saldo Disponível (R$)</label>
                                <input type="number" value={data.kpis.balance} onChange={(e) => updateKPI('balance', e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 outline-none" />
                                </div>
                                <div>
                                <label className="block text-slate-400 text-xs mb-1">A Receber (R$)</label>
                                <input type="number" value={data.kpis.pending} onChange={(e) => updateKPI('pending', e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 outline-none" />
                                </div>
                                <div>
                                <label className="block text-slate-400 text-xs mb-1">Vendas Hoje (R$)</label>
                                <input type="number" value={data.kpis.todaySales} onChange={(e) => updateKPI('todaySales', e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 outline-none" />
                                </div>
                                <div>
                                <label className="block text-slate-400 text-xs mb-1">Conversão (%)</label>
                                <input type="number" value={data.kpis.conversion} onChange={(e) => updateKPI('conversion', e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white focus:ring-1 focus:ring-emerald-500 outline-none" />
                                </div>
                            </div>
                        </div>

                        {/* Payment Stats */}
                        <div className="space-y-4">
                            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800 pb-2">Métodos de Pagamento (%)</h4>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-slate-400 text-xs mb-1">Cartão ({data.paymentStats.credit}%)</label>
                                    <input type="range" min="0" max="100" value={data.paymentStats.credit} onChange={(e) => updatePaymentStat('credit', e.target.value)} className="w-full accent-emerald-500" />
                                </div>
                                <div>
                                    <label className="block text-slate-400 text-xs mb-1">PIX ({data.paymentStats.pix}%)</label>
                                    <input type="range" min="0" max="100" value={data.paymentStats.pix} onChange={(e) => updatePaymentStat('pix', e.target.value)} className="w-full accent-emerald-500" />
                                </div>
                                <div>
                                    <label className="block text-slate-400 text-xs mb-1">Boleto ({data.paymentStats.boleto}%)</label>
                                    <input type="range" min="0" max="100" value={data.paymentStats.boleto} onChange={(e) => updatePaymentStat('boleto', e.target.value)} className="w-full accent-emerald-500" />
                                </div>
                            </div>
                        </div>

                        {/* Chart Control */}
                        <div className="flex items-center justify-between p-4 bg-slate-950 rounded border border-slate-800">
                            <div>
                                <p className="text-white text-sm font-medium">Regerar Gráfico</p>
                                <p className="text-slate-500 text-xs">Atualiza os dados visuais do gráfico de faturamento.</p>
                            </div>
                            <button onClick={regenerateChart} className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg transition-colors">
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        </div>
                   </div>
               )}

               {activeTab === 'content' && (
                   <div className="space-y-8">
                       {/* Products Manager */}
                       <div className="space-y-4">
                            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800 pb-2">Gerenciar Produtos</h4>
                            <div className="flex gap-2 mb-4">
                                <input placeholder="Nome" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <input placeholder="Preço" type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-24 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <input placeholder="Vendas" type="number" value={newProduct.sales} onChange={e => setNewProduct({...newProduct, sales: e.target.value})} className="w-20 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <button onClick={handleAddProduct} className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded"><Plus className="w-4 h-4" /></button>
                            </div>
                            <div className="space-y-2 max-h-40 overflow-y-auto">
                                {data.products.map((p: any) => (
                                    <div key={p.id} className="flex justify-between items-center bg-slate-800 p-2 rounded text-sm">
                                        <span className="text-white">{p.name}</span>
                                        <button onClick={() => removeItem('products', p.id)} className="text-red-400 hover:text-red-300"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                ))}
                            </div>
                       </div>

                       {/* Campaigns Manager */}
                       <div className="space-y-4">
                            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800 pb-2">Gerenciar Campanhas</h4>
                            <div className="flex gap-2 mb-4">
                                <input placeholder="Nome" value={newCampaign.name} onChange={e => setNewCampaign({...newCampaign, name: e.target.value})} className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <select value={newCampaign.source} onChange={e => setNewCampaign({...newCampaign, source: e.target.value})} className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white">
                                    <option value="Facebook">Facebook</option>
                                    <option value="Google">Google</option>
                                    <option value="Instagram">Instagram</option>
                                    <option value="Email">Email</option>
                                </select>
                                <input placeholder="ROI" value={newCampaign.roi} onChange={e => setNewCampaign({...newCampaign, roi: e.target.value})} className="w-20 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <button onClick={handleAddCampaign} className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded"><Plus className="w-4 h-4" /></button>
                            </div>
                            <div className="space-y-2 max-h-40 overflow-y-auto">
                                {data.campaigns.map((c: any) => (
                                    <div key={c.id} className="flex justify-between items-center bg-slate-800 p-2 rounded text-sm">
                                        <span className="text-white">{c.name}</span>
                                        <button onClick={() => removeItem('campaigns', c.id)} className="text-red-400 hover:text-red-300"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                ))}
                            </div>
                       </div>
                   </div>
               )}

               {activeTab === 'config' && (
                   <div className="space-y-8">
                       {/* User Profile */}
                       <div className="space-y-4">
                            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800 pb-2">Perfil do Admin</h4>
                            <input value={data.user.name} onChange={(e) => updateUser('name', e.target.value)} placeholder="Nome" className="w-full mb-2 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white" />
                            <input value={data.user.email} onChange={(e) => updateUser('email', e.target.value)} placeholder="Email" className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white" />
                       </div>

                       {/* Clients Manager */}
                       <div className="space-y-4">
                            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800 pb-2">Adicionar Clientes</h4>
                            <div className="flex gap-2">
                                <input placeholder="Nome" value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})} className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <input placeholder="Email" value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})} className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <button onClick={handleAddClient} className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded"><Plus className="w-4 h-4" /></button>
                            </div>
                            <div className="text-xs text-slate-500 mt-2">Total de clientes: {data.clients.length}</div>
                       </div>

                       {/* Accounts Manager */}
                       <div className="space-y-4">
                            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800 pb-2">Contas Bancárias (Saque)</h4>
                            <div className="grid grid-cols-2 gap-2 mb-2">
                                <input placeholder="Nome da Conta" value={newAccount.name} onChange={e => setNewAccount({...newAccount, name: e.target.value})} className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <select value={newAccount.bank} onChange={e => setNewAccount({...newAccount, bank: e.target.value})} className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white">
                                    <option value="Nubank">Nubank</option>
                                    <option value="Inter">Inter</option>
                                    <option value="Itaú">Itaú</option>
                                    <option value="Bradesco">Bradesco</option>
                                </select>
                            </div>
                            <div className="flex gap-2">
                                <input placeholder="Agência" value={newAccount.agency} onChange={e => setNewAccount({...newAccount, agency: e.target.value})} className="w-24 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <input placeholder="Conta" value={newAccount.account} onChange={e => setNewAccount({...newAccount, account: e.target.value})} className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-white" />
                                <button onClick={handleAddAccount} className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded"><Plus className="w-4 h-4" /></button>
                            </div>
                            <div className="space-y-2 mt-2 max-h-32 overflow-y-auto">
                                {data.bankAccounts.map((acc: any) => (
                                    <div key={acc.id} className="flex justify-between items-center bg-slate-800 p-2 rounded text-sm">
                                        <span className="text-white truncate">{acc.name} ({acc.bank})</span>
                                        <button onClick={() => removeItem('bankAccounts', acc.id)} className="text-red-400 hover:text-red-300"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                ))}
                            </div>
                       </div>
                   </div>
               )}

             </div>

             {/* Footer */}
             <div className="p-4 border-t border-slate-800 bg-slate-900 rounded-b-xl flex justify-end gap-2">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg shadow-emerald-500/20"
                >
                  Salvar Alterações
                </button>
             </div>
          </div>
        </div>
      )}
    </>
  );
};

// --- PAGES ---

const DashboardHome = () => {
  const { data } = useContext(DashboardContext);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm transition-all hover:border-emerald-500/20">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium">Saldo Disponível</p>
              <h3 className="text-2xl font-bold text-white mt-1">{formatCurrency(data.kpis.balance)}</h3>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Wallet className="w-6 h-6 text-emerald-500" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-emerald-400 flex items-center font-medium">
              <ArrowUpRight className="w-4 h-4 mr-1" /> +12.5%
            </span>
            <span className="text-slate-500 ml-2">vs. mês anterior</span>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm transition-all hover:border-yellow-500/20">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium">A Receber</p>
              <h3 className="text-2xl font-bold text-white mt-1">{formatCurrency(data.kpis.pending)}</h3>
            </div>
            <div className="p-2 bg-yellow-500/10 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-slate-400">Disponível em 14 dias</span>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm transition-all hover:border-blue-500/20">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium">Vendas Hoje</p>
              <h3 className="text-2xl font-bold text-white mt-1">{formatCurrency(data.kpis.todaySales)}</h3>
            </div>
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-emerald-400 flex items-center font-medium">
              <ArrowUpRight className="w-4 h-4 mr-1" /> +5.2%
            </span>
            <span className="text-slate-500 ml-2">vs. ontem</span>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm transition-all hover:border-purple-500/20">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium">Conversão Geral</p>
              <h3 className="text-2xl font-bold text-white mt-1">{data.kpis.conversion}%</h3>
            </div>
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-500" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-red-400 flex items-center font-medium">
              <ArrowDownRight className="w-4 h-4 mr-1" /> -1.2%
            </span>
            <span className="text-slate-500 ml-2">vs. média</span>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Faturamento (30 dias)</h3>
            <select className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-emerald-500 outline-none">
              <option>Últimos 30 dias</option>
              <option>Últimos 7 dias</option>
              <option>Este ano</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                  tickFormatter={(value) => `R$ ${value}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ color: '#10b981' }}
                  formatter={(value: number) => [`R$ ${value},00`, 'Faturamento']}
                />
                <Area 
                  type="monotone" 
                  dataKey="faturamento" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6">Métodos de Pagamento</h3>
          <div className="flex-1 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Cartão de Crédito</span>
                <span className="text-white font-medium">{data.paymentStats.credit}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${data.paymentStats.credit}%` }}></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">PIX</span>
                <span className="text-white font-medium">{data.paymentStats.pix}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full opacity-80" style={{ width: `${data.paymentStats.pix}%` }}></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Boleto</span>
                <span className="text-white font-medium">{data.paymentStats.boleto}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full opacity-60" style={{ width: `${data.paymentStats.boleto}%` }}></div>
              </div>
            </div>
          </div>
          <div className="mt-8 p-4 bg-slate-900 rounded-lg border border-slate-800">
             <p className="text-xs text-slate-500 text-center uppercase tracking-wide">Dica do sistema</p>
             <p className="text-sm text-slate-300 text-center mt-1">Ofertas com PIX aumentam a conversão em até 15%.</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions Preview */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-white">Transações Recentes</h3>
          <button className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">Ver todas</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/50 text-slate-400 font-medium border-b border-slate-700">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Método</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {data.transactions.slice(0, 5).map((trx: any) => (
                <tr key={trx.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-500 text-xs">{trx.id}</td>
                  <td className="px-6 py-4 text-white font-medium">{trx.customer}</td>
                  <td className="px-6 py-4 text-slate-300">{formatCurrency(trx.amount)}</td>
                  <td className="px-6 py-4 text-slate-400">{trx.method}</td>
                  <td className="px-6 py-4"><StatusBadge status={trx.status} /></td>
                  <td className="px-6 py-4 text-slate-500">{formatDate(trx.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const TransactionsPage = () => {
  const { data } = useContext(DashboardContext);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' 
    ? data.transactions 
    : data.transactions.filter((t: any) => t.status === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-white">Transações</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Buscar transação..." 
              className="bg-slate-800 border border-slate-700 text-slate-200 pl-9 pr-4 py-2 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 outline-none w-64"
            />
          </div>
          <button className="flex items-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition-colors">
            <Filter className="w-4 h-4" /> Filtros
          </button>
          <button className="flex items-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" /> Exportar
          </button>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-700">
          {['all', 'paid', 'pending', 'failed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                filter === tab 
                  ? 'border-emerald-500 text-emerald-400 bg-slate-800' 
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              {tab === 'all' ? 'Todas' : tab === 'paid' ? 'Aprovadas' : tab === 'pending' ? 'Pendentes' : 'Recusadas'}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/50 text-slate-400 font-medium border-b border-slate-700">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Método</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filtered.map((trx: any) => (
                <tr key={trx.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-500 text-xs">{trx.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-white font-medium">{trx.customer}</div>
                    <div className="text-slate-500 text-xs">{trx.email}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-300 font-medium">{formatCurrency(trx.amount)}</td>
                  <td className="px-6 py-4 text-slate-400">{trx.method}</td>
                  <td className="px-6 py-4"><StatusBadge status={trx.status} /></td>
                  <td className="px-6 py-4 text-slate-500">{formatDate(trx.date)}</td>
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-white">...</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              Nenhuma transação encontrada com este filtro.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductsPage = () => {
  const { data } = useContext(DashboardContext);
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Produtos</h2>
        <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-500/20">
          + Novo Produto
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {data.products.map((product: any) => (
          <div key={product.id} className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-emerald-500/30 transition-colors">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="w-16 h-16 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-8 h-8 text-slate-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{product.name}</h3>
                <p className="text-emerald-400 font-medium">{formatCurrency(product.price)}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 w-full md:w-auto justify-between md:justify-end">
              <div className="text-center md:text-right">
                <p className="text-slate-500 text-xs uppercase tracking-wide">Vendas</p>
                <p className="text-white font-bold text-lg">{product.sales}</p>
              </div>
              <div className="text-center md:text-right">
                <p className="text-slate-500 text-xs uppercase tracking-wide">Receita Total</p>
                <p className="text-white font-bold text-lg">{formatCurrency(product.revenue)}</p>
              </div>
              <div className="text-center md:text-right">
                <p className="text-slate-500 text-xs uppercase tracking-wide">Conversão</p>
                <p className="text-emerald-400 font-bold text-lg">{product.conversion}</p>
              </div>
              <div className="flex items-center">
                <button className="text-slate-400 hover:text-white p-2 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors">
                  Gerenciar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ClientsPage = () => {
    const { data } = useContext(DashboardContext);

    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Clientes</h2>
            
            <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-900/50 text-slate-400 font-medium border-b border-slate-700">
                        <tr>
                            <th className="px-6 py-4">Nome</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Total Gasto</th>
                            <th className="px-6 py-4">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {data.clients.map((client: any) => (
                            <tr key={client.id} className="hover:bg-slate-700/30 transition-colors">
                                <td className="px-6 py-4 text-white font-medium">{client.name}</td>
                                <td className="px-6 py-4 text-slate-400">{client.email}</td>
                                <td className="px-6 py-4"><StatusBadge status={client.status} /></td>
                                <td className="px-6 py-4 text-emerald-400 font-medium">{formatCurrency(client.spent)}</td>
                                <td className="px-6 py-4">
                                    <button className="text-slate-400 hover:text-white">Editar</button>
                                </td>
                            </tr>
                        ))}
                        {data.clients.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-slate-500">Nenhum cliente cadastrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const WithdrawalPage = () => {
  const { data, performWithdraw } = useContext(DashboardContext);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [activeAccount, setActiveAccount] = useState<number | null>(null);

  useEffect(() => {
      // Set first active account if available
      const acc = data.bankAccounts.find((a:any) => a.active);
      if(acc) setActiveAccount(acc.id);
      else if(data.bankAccounts.length > 0) setActiveAccount(data.bankAccounts[0].id);
  }, [data.bankAccounts]);

  const handleWithdraw = () => {
    if (data.kpis.balance <= 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      performWithdraw();
      setIsProcessing(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <h2 className="text-2xl font-bold text-white">Saques</h2>

      {showToast && (
        <div className="absolute top-0 right-0 bg-emerald-500 text-white px-6 py-3 rounded-lg shadow-xl animate-bounce flex items-center gap-2 z-50">
          <CheckCircle2 className="w-5 h-5" />
          Solicitação de saque enviada com sucesso
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
           <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-sm text-center">
              <div className="inline-block p-4 bg-slate-900 rounded-full mb-4">
                <Wallet className="w-10 h-10 text-emerald-500" />
              </div>
              <h3 className="text-slate-400 font-medium">Saldo Disponível para Saque</h3>
              <h1 className="text-4xl font-bold text-white mt-2 mb-6">{formatCurrency(data.kpis.balance)}</h1>
              
              <button 
                onClick={handleWithdraw}
                disabled={isProcessing || data.kpis.balance <= 0}
                className={`bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/20 w-full max-w-xs 
                ${(isProcessing || data.kpis.balance <= 0) ? 'opacity-50 cursor-not-allowed transform-none hover:scale-100' : ''}`}
              >
                {isProcessing ? 'Processando...' : data.kpis.balance <= 0 ? 'Saldo Insuficiente' : 'Solicitar Saque Agora'}
              </button>
              <p className="text-slate-500 text-sm mt-4">Taxa de saque: R$ 0,00 (Promocional)</p>
           </div>

           <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-slate-700">
               <h3 className="text-lg font-semibold text-white">Histórico de Saques</h3>
             </div>
             <table className="w-full text-left text-sm">
                <thead className="bg-slate-900/50 text-slate-400 font-medium border-b border-slate-700">
                  <tr>
                    <th className="px-6 py-4">Data</th>
                    <th className="px-6 py-4">Valor</th>
                    <th className="px-6 py-4">Banco</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {data.withdrawHistory.map((h: any, idx: number) => (
                    <tr key={idx}>
                        <td className="px-6 py-4 text-slate-500">{h.date}</td>
                        <td className="px-6 py-4 text-white font-medium">{formatCurrency(h.amount)}</td>
                        <td className="px-6 py-4 text-slate-400">{h.bank}</td>
                        <td className="px-6 py-4"><StatusBadge status={h.status} /></td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
            <h3 className="text-lg font-semibold text-white mb-4">Conta Bancária</h3>
            
            <div className="space-y-3">
                {data.bankAccounts.map((acc: any) => (
                    <div 
                        key={acc.id}
                        onClick={() => setActiveAccount(acc.id)}
                        className={`p-4 rounded-lg border flex items-center gap-4 cursor-pointer transition-colors ${
                            activeAccount === acc.id 
                            ? 'bg-slate-900 border-emerald-500 ring-1 ring-emerald-500' 
                            : 'bg-slate-900 border-slate-800 hover:border-slate-600'
                        }`}
                    >
                        <div className={`${acc.color} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs`}>
                            {acc.bank.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1">
                            <p className="text-white font-medium">{acc.name}</p>
                            <p className="text-slate-500 text-xs">Ag: {acc.agency} • Conta: {acc.account}</p>
                        </div>
                        {activeAccount === acc.id && <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>}
                    </div>
                ))}
            </div>

            <button className="mt-4 w-full border border-dashed border-slate-600 text-slate-400 py-3 rounded-lg hover:bg-slate-800/50 hover:text-white transition-colors text-sm flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Adicionar nova conta no Painel
            </button>
          </div>

          <div className="bg-blue-500/10 p-6 rounded-xl border border-blue-500/20">
            <h4 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Importante
            </h4>
            <p className="text-blue-200/70 text-sm leading-relaxed">
              Saques solicitados até as 15:00 são processados no mesmo dia útil.
              O valor mínimo para saque é de R$ 5,00.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const CampaignsPage = () => {
  const { data } = useContext(DashboardContext);
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-white">Campanhas & Marketing</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.campaigns.map((camp: any) => (
          <div key={camp.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm hover:border-emerald-500/30 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${
                camp.source === 'Facebook' ? 'bg-blue-600/20 text-blue-500' :
                camp.source === 'Google' ? 'bg-red-500/20 text-red-500' :
                camp.source === 'Instagram' ? 'bg-pink-600/20 text-pink-500' :
                'bg-yellow-500/20 text-yellow-500'
              }`}>
                <MousePointer2 className="w-6 h-6" />
              </div>
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded text-xs">ROI: {camp.roi}</span>
            </div>
            <h3 className="text-white font-bold text-lg mb-1 truncate">{camp.name}</h3>
            <p className="text-slate-500 text-sm mb-4">Fonte: {camp.source}</p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
              <div>
                <p className="text-slate-500 text-xs uppercase">Cliques</p>
                <p className="text-white font-bold">{camp.clicks.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-slate-500 text-xs uppercase">Vendas</p>
                <p className="text-white font-bold">{camp.conversions}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
        <h3 className="text-lg font-semibold text-white mb-6">Performance de Tráfego</h3>
        <div className="h-64 w-full">
           <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.campaigns}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={(val) => val.split(' ')[0]} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                <Tooltip 
                  cursor={{fill: '#334155', opacity: 0.2}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Bar dataKey="clicks" name="Cliques" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="conversions" name="Conversões" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// --- AUTH ---

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState('admin@nexuspay.com');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
             <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30 transform rotate-3">
               <CreditCard className="text-slate-900 w-7 h-7" />
             </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">NexusPay</h1>
          <p className="text-slate-400">Entre para gerenciar seu império digital.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-slate-400 text-sm font-medium mb-2">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-4 py-3 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm font-medium mb-2">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-4 py-3 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-lg transition-all shadow-lg shadow-emerald-500/20 flex justify-center items-center"
            disabled={loading}
          >
            {loading ? (
              <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
            ) : 'Acessar Dashboard'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500 bg-slate-800/50 py-2 px-4 rounded-full inline-block">
             🔒 Ambiente Seguro
          </p>
        </div>
      </div>
    </div>
  );
};

// --- LAYOUT ---

const Sidebar = ({ activePage, setPage, isMobile, isOpen, setIsOpen }: any) => {
  const { data } = useContext(DashboardContext);
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Visão Geral' },
    { id: 'transactions', icon: CreditCard, label: 'Transações' },
    { id: 'products', icon: ShoppingBag, label: 'Produtos' },
    { id: 'campaigns', icon: MousePointer2, label: 'Campanhas' },
    { id: 'withdraw', icon: Wallet, label: 'Saques' },
    { id: 'customers', icon: Users, label: 'Clientes' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full bg-slate-900 border-r border-slate-800 z-50 transition-all duration-300
        ${isOpen ? 'w-64 translate-x-0' : isMobile ? '-translate-x-full' : 'w-64'}
      `}>
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-md shadow-emerald-500/20">
            <CreditCard className="text-slate-900 w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">NexusPay</h1>
        </div>

        <nav className="p-4 space-y-1 mt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setPage(item.id);
                if (isMobile) setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activePage === item.id 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activePage === item.id ? 'text-emerald-400' : 'text-slate-500'}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 w-full p-6 border-t border-slate-800">
           <div className="bg-slate-800 rounded-lg p-4 mb-4">
             <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 text-xs font-bold">{data.user.initials}</div>
               <div>
                 <p className="text-white text-sm font-medium">{data.user.name}</p>
                 <p className="text-slate-500 text-xs">{data.user.email}</p>
               </div>
             </div>
           </div>
           <button 
             onClick={() => window.location.reload()}
             className="flex items-center gap-2 text-slate-400 hover:text-white text-sm w-full px-2"
           >
             <LogOut className="w-4 h-4" /> Sair da conta
           </button>
        </div>
      </aside>
    </>
  );
};

const Header = ({ title, toggleSidebar }: any) => {
  return (
    <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-slate-200 font-semibold text-lg hidden md:block">
          {title === 'dashboard' ? 'Visão Geral' : 
           title === 'transactions' ? 'Transações' : 
           title === 'products' ? 'Produtos' :
           title === 'campaigns' ? 'Campanhas' :
           title === 'customers' ? 'Clientes' :
           'Saques'}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-full border border-slate-700">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs text-slate-300 font-medium">Sistema Operacional</span>
        </div>
        <button className="relative text-slate-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
};

// --- APP ROOT ---

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive check
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setIsSidebarOpen(!mobile);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <DashboardProvider>
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
        
        <Sidebar 
          activePage={currentPage} 
          setPage={setCurrentPage} 
          isMobile={isMobile}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        <div className={`transition-all duration-300 ${isSidebarOpen && !isMobile ? 'pl-64' : 'pl-0'}`}>
          <Header 
            title={currentPage} 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          />

          <main className="p-4 md:p-8 max-w-7xl mx-auto pb-20">
            {currentPage === 'dashboard' && <DashboardHome />}
            {currentPage === 'transactions' && <TransactionsPage />}
            {currentPage === 'products' && <ProductsPage />}
            {currentPage === 'campaigns' && <CampaignsPage />}
            {currentPage === 'withdraw' && <WithdrawalPage />}
            {currentPage === 'customers' && <ClientsPage />}
          </main>
        </div>
        
        {/* The hidden admin panel */}
        <AdminPanel />
      </div>
    </DashboardProvider>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);