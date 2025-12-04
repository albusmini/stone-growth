import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Truck, 
  Package, 
  Grid, 
  Bell, 
  Search, 
  Plus, 
  Phone, 
  MoreVertical, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  X,
  Share2,
  Edit,
  Download,
  Send,
  Menu,
  ArrowRight,
  Filter,
  List as ListIcon,
  LayoutGrid,
  Wallet,
  HardHat,
  Receipt,
  Camera,
  Hammer
} from 'lucide-react';

// --- MOCK DATA ---

const PRODUCTS = [
  { id: 'SKU001', name: 'Black Galaxy Granite', category: 'Granite', stock: 4500, price: 180, image: 'https://images.unsplash.com/photo-1621262660205-2487627448e8?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU002', name: 'Italian Carrara Marble', category: 'Marble', stock: 1200, price: 350, image: 'https://images.unsplash.com/photo-1598555815610-c4d62357c913?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU003', name: 'Teakwood Sandstone', category: 'Sandstone', stock: 8000, price: 85, image: 'https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU004', name: 'Kota Stone Blue', category: 'Limestone', stock: 15000, price: 28, image: 'https://images.unsplash.com/photo-1616428464629-9e20a0001004?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU005', name: 'Tan Brown Granite', category: 'Granite', stock: 200, price: 120, image: 'https://images.unsplash.com/photo-1596472477382-7209355470d0?q=80&w=500&auto=format&fit=crop', status: 'Low Stock' },
  { id: 'SKU006', name: 'Travertine Beige', category: 'Marble', stock: 600, price: 420, image: 'https://images.unsplash.com/photo-1606391444641-52f281483864?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
];

const INITIAL_LEADS = [
  { id: 1, name: 'Ramesh Gupta', source: 'Website', product: 'Italian Carrara Marble', value: 350000, time: '2h ago', stage: 'Enquiry', isHot: false, phone: '+91 98765 43210' },
  { id: 2, name: 'Blue Hills Resort', source: 'Walk-in', product: 'Granite', value: 450000, time: '4h ago', stage: 'Enquiry', isHot: true, phone: '+91 98765 12345' },
  { id: 3, name: 'Sita Construction', source: 'Indiamart', product: 'Kota Stone', value: 120000, time: '1d ago', stage: 'Quotation', isHot: false, phone: '+91 99887 76655' },
  { id: 4, name: 'Villa Project - OMR', source: 'Referral', product: 'Multiple', value: 850000, time: '3d ago', stage: 'Negotiation', isHot: true, phone: '+91 91234 56789' },
  { id: 5, name: 'Mr. Ankit Verma', source: 'Website', product: 'Sandstone', value: 45000, time: '1w ago', stage: 'Confirmed', isHot: false, phone: '+91 98989 89898' },
];

const INITIAL_ORDERS = [
  { id: 'ORD-204', customer: 'Mr. Ankit Verma', items: 'Teakwood Sandstone (500 sqft)', status: 'Dispatching', weight: '800 kg', driver: 'Rajesh', vehicle: 'Tata Ace (TN-38-BZ-1920)' },
  { id: 'ORD-203', customer: 'City Center Mall', items: 'Black Galaxy (2000 sqft)', status: 'Pending', weight: '3200 kg', driver: null, vehicle: null },
];

const TRUCKS = [
  { id: 'TRK-01', name: 'Tata Ace (TN-38-BZ-1920)', capacity: '1.5 Ton', status: 'Loading', load: 80 },
  { id: 'TRK-02', name: 'Ashok Leyland (TN-66-X-4422)', capacity: '10 Ton', status: 'Available', load: 0 },
  { id: 'TRK-03', name: 'Mahindra Bolero (TN-33-A-1122)', capacity: '2 Ton', status: 'On Route', load: 100 },
];

const SITES = [
    { id: 'site1', name: 'Villa Project - OMR' },
    { id: 'site2', name: 'City Center Mall' },
    { id: 'site3', name: 'Greenfield Apartments' }
];

const LABORERS = [
    { id: 'l1', name: 'Ramesh (Mason)', dailyRate: 1200 },
    { id: 'l2', name: 'Suresh (Helper)', dailyRate: 800 },
    { id: 'l3', name: 'Karthik (Polisher)', dailyRate: 1500 }
];

// --- COMPONENTS ---

const Card = ({ children, className = '', padding = 'p-6' }) => (
  <div className={`bg-white rounded-xl border border-stone-200 shadow-sm ${padding} ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, type = 'neutral' }) => {
  const styles = {
    neutral: 'bg-stone-100 text-stone-600',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-rose-100 text-rose-700',
    hot: 'bg-orange-100 text-orange-700 font-bold',
    info: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[type]}`}>
      {children}
    </span>
  );
};

const Button = ({ children, variant = 'primary', size = 'md', icon: Icon, onClick, className = '' }) => {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-stone-900 text-white hover:bg-stone-800 focus:ring-stone-900",
    secondary: "bg-stone-100 text-stone-900 hover:bg-stone-200 focus:ring-stone-500",
    outline: "border border-stone-300 bg-transparent text-stone-700 hover:bg-stone-50 focus:ring-stone-500",
    ghost: "text-stone-600 hover:bg-stone-100 hover:text-stone-900",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-md",
    md: "px-4 py-2 text-sm rounded-lg",
    lg: "px-6 py-3 text-base rounded-lg",
    icon: "p-2 rounded-lg",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} onClick={onClick}>
      {Icon && <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} />}
      {children}
    </button>
  );
};

// --- MONEY & SITE TRACKER COMPONENTS ---

const MoneyTracker = () => {
    const [smsText, setSmsText] = useState('');
    const [transactions, setTransactions] = useState([
        { id: 1, desc: 'Petrol - TN38 Truck', amount: 2500, category: 'Transport', date: '2025-12-01' },
        { id: 2, desc: 'Lunch for Staff', amount: 450, category: 'Food', date: '2025-12-01' }
    ]);
    
    // Form State
    const [amount, setAmount] = useState('');
    const [desc, setDesc] = useState('');
    const [category, setCategory] = useState('Misc');

    // Site Expenses State
    const [activeTab, setActiveTab] = useState('general'); // 'general' | 'sites'
    const [selectedSite, setSelectedSite] = useState(SITES[0].id);
    const [expenseType, setExpenseType] = useState('material'); // 'material' | 'labor'
    const [selectedLabor, setSelectedLabor] = useState(LABORERS[0].id);
    const [billProof, setBillProof] = useState(null);

    const parseSMS = () => {
        // Simple logic to extract amount and merchant from a typical SMS string
        // "Sent Rs. 5000 to Hardware Shop on 12/12"
        const amountMatch = smsText.match(/Rs\.?\s*(\d+)/i) || smsText.match(/INR\s*(\d+)/i);
        const merchantMatch = smsText.match(/to\s+([A-Za-z0-9\s]+?)\s+on/i);
        
        if (amountMatch) setAmount(amountMatch[1]);
        if (merchantMatch) setDesc(merchantMatch[1]);
        
        // Don't auto-set category, user wants manual
    };

    const handleAddExpense = () => {
        const newTxn = {
            id: Date.now(),
            desc: desc || (expenseType === 'labor' ? 'Labor Payment' : 'Site Expense'),
            amount: amount,
            category: activeTab === 'sites' ? 'Project: ' + SITES.find(s=>s.id === selectedSite).name : category,
            date: new Date().toISOString().split('T')[0],
            isSiteExpense: activeTab === 'sites',
            proof: billProof
        };
        setTransactions([newTxn, ...transactions]);
        setAmount('');
        setDesc('');
        setBillProof(null);
        alert("Expense Recorded Successfully");
    };

    return (
        <div className="space-y-6 animate-fade-in pb-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-serif text-stone-800">Money & Expenses</h2>
                    <p className="text-stone-500 text-sm">Track daily spends and site costs manually.</p>
                </div>
                <div className="flex bg-stone-100 p-1 rounded-lg">
                    <button 
                        onClick={() => setActiveTab('general')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'general' ? 'bg-white shadow text-stone-900' : 'text-stone-500 hover:text-stone-900'}`}
                    >
                        General Spends
                    </button>
                    <button 
                        onClick={() => setActiveTab('sites')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'sites' ? 'bg-white shadow text-stone-900' : 'text-stone-500 hover:text-stone-900'}`}
                    >
                        Site Expenses
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* INPUT FORM COLUMN */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="bg-white">
                        {activeTab === 'general' ? (
                            <div className="space-y-4">
                                <h3 className="font-bold text-stone-800 flex items-center gap-2">
                                    <Wallet className="w-5 h-5 text-amber-600" /> New Entry
                                </h3>
                                
                                {/* SMS Parser */}
                                <div className="bg-stone-50 p-3 rounded-lg border border-stone-200">
                                    <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Quick Parse SMS</label>
                                    <textarea 
                                        className="w-full text-xs p-2 border border-stone-200 rounded mb-2 bg-white" 
                                        rows="2"
                                        placeholder="Paste SMS here (e.g. 'Paid Rs.1200 for Tea')"
                                        value={smsText}
                                        onChange={(e) => setSmsText(e.target.value)}
                                    ></textarea>
                                    <Button size="sm" variant="secondary" className="w-full text-xs" onClick={parseSMS}>Extract Details</Button>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Amount</label>
                                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full border border-stone-300 rounded-lg p-2.5 focus:ring-amber-500" placeholder="0.00" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                                    <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full border border-stone-300 rounded-lg p-2.5" placeholder="What was this for?" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Category (Manual)</label>
                                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-stone-300 rounded-lg p-2.5 bg-white">
                                        <option>Fuel / Transport</option>
                                        <option>Food / Snacks</option>
                                        <option>Office Supplies</option>
                                        <option>Maintenance</option>
                                        <option>Misc</option>
                                    </select>
                                </div>
                                <Button className="w-full" onClick={handleAddExpense}>Record Expense</Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <h3 className="font-bold text-stone-800 flex items-center gap-2">
                                    <HardHat className="w-5 h-5 text-amber-600" /> Site Operations
                                </h3>

                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-1">Select Site</label>
                                    <select 
                                        value={selectedSite} 
                                        onChange={(e) => setSelectedSite(e.target.value)}
                                        className="w-full border border-stone-300 rounded-lg p-2.5 bg-stone-50 font-medium"
                                    >
                                        {SITES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </select>
                                </div>

                                <div className="flex bg-stone-100 p-1 rounded-md">
                                    <button 
                                        onClick={() => setExpenseType('material')}
                                        className={`flex-1 py-1.5 text-xs font-bold rounded ${expenseType === 'material' ? 'bg-white shadow text-stone-800' : 'text-stone-500'}`}
                                    >
                                        Material / Bill
                                    </button>
                                    <button 
                                        onClick={() => setExpenseType('labor')}
                                        className={`flex-1 py-1.5 text-xs font-bold rounded ${expenseType === 'labor' ? 'bg-white shadow text-stone-800' : 'text-stone-500'}`}
                                    >
                                        Labor Payment
                                    </button>
                                </div>

                                {expenseType === 'labor' ? (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-stone-700 mb-1">Worker Name</label>
                                            <select 
                                                value={selectedLabor}
                                                onChange={(e) => setSelectedLabor(e.target.value)}
                                                className="w-full border border-stone-300 rounded-lg p-2.5 bg-white"
                                            >
                                                {LABORERS.map(l => <option key={l.id} value={l.id}>{l.name} - ₹{l.dailyRate}/day</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-stone-700 mb-1">Amount Paid</label>
                                            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full border border-stone-300 rounded-lg p-2.5" placeholder="₹" />
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-stone-700 mb-1">Material / Item</label>
                                            <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full border border-stone-300 rounded-lg p-2.5" placeholder="e.g. Cement, Sand, Tools" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-stone-700 mb-1">Cost</label>
                                            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full border border-stone-300 rounded-lg p-2.5" placeholder="₹" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-stone-700 mb-1">Upload Bill/Photo</label>
                                            <button 
                                                className={`w-full border-2 border-dashed ${billProof ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-stone-300 bg-stone-50 text-stone-500'} rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-colors`}
                                                onClick={() => setBillProof('bill_image.jpg')}
                                            >
                                                {billProof ? (
                                                    <><CheckCircle2 className="w-6 h-6" /> <span>Bill Attached</span></>
                                                ) : (
                                                    <><Camera className="w-6 h-6" /> <span>Tap to take photo of Bill</span></>
                                                )}
                                            </button>
                                        </div>
                                    </>
                                )}
                                
                                <Button className="w-full bg-amber-600 hover:bg-amber-700" onClick={handleAddExpense}>
                                    Save Site Record
                                </Button>
                            </div>
                        )}
                    </Card>
                </div>

                {/* LIST/HISTORY COLUMN */}
                <div className="lg:col-span-2">
                    <Card className="h-full min-h-[500px]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-stone-800 text-lg">Recent Transactions</h3>
                            <Button variant="outline" size="sm" icon={Download}>Report</Button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-stone-50 text-stone-600 font-medium border-b border-stone-200">
                                    <tr>
                                        <th className="px-6 py-4">Description</th>
                                        <th className="px-6 py-4">Category / Site</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4">Proof</th>
                                        <th className="px-6 py-4 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-100">
                                    {transactions.map((txn) => (
                                        <tr key={txn.id} className="hover:bg-stone-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-stone-900">{txn.desc}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {txn.isSiteExpense ? (
                                                    <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-bold">{txn.category}</span>
                                                ) : (
                                                    <span className="text-stone-500">{txn.category}</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-stone-400">{txn.date}</td>
                                            <td className="px-6 py-4">
                                                {txn.proof && <Receipt className="w-4 h-4 text-emerald-600 cursor-pointer" />}
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-stone-900">₹{parseInt(txn.amount).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

// --- VIEWS (Original + New) ---

const Dashboard = ({ setActiveView }) => {
  const Chart = () => (
    <div className="w-full h-64 mt-4 relative">
        <div className="absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between text-[10px] text-stone-400 font-medium text-right pr-2">
            <span>8L</span>
            <span>6L</span>
            <span>4L</span>
            <span>2L</span>
            <span>0</span>
        </div>
      <svg viewBox="0 0 1000 250" className="w-full h-full overflow-visible ml-10 pr-10" preserveAspectRatio="none">
        {[0, 62.5, 125, 187.5, 250].map((y, i) => (
          <line key={i} x1="0" y1={y} x2="960" y2={y} stroke="#e7e5e4" strokeWidth="1" strokeDasharray="4 4" />
        ))}
        <defs>
          <linearGradient id="sales-gradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#d97706" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,200 C150,180 300,50 480,80 S 750,230 960,30 V 250 H 0 Z" fill="url(#sales-gradient)" />
        <path d="M0,200 C150,180 300,50 480,80 S 750,230 960,30" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
        {[{cx: 0, cy: 200}, {cx: 240, cy: 110}, {cx: 480, cy: 80}, {cx: 720, cy: 130}, {cx: 960, cy: 30}].map((point, i) => (
            <g key={i} className="group cursor-pointer">
                <circle cx={point.cx} cy={point.cy} r="5" fill="#fff" stroke="#d97706" strokeWidth="3" className="transition-all group-hover:r-7" />
            </g>
        ))}
      </svg>
      <div className="flex justify-between text-xs text-stone-500 mt-2 ml-10 pr-0 font-medium">
        <span>1 Nov</span>
        <span>8 Nov</span>
        <span>15 Nov</span>
        <span>22 Nov</span>
        <span>29 Nov</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-stone-900 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="text-stone-400 text-sm font-medium tracking-wider mb-1">MORNING SNAPSHOT</div>
            <h1 className="text-3xl font-serif mb-2">Good afternoon, Abhi.</h1>
            <p className="text-stone-300 max-w-xl">
              You have <span className="text-orange-400 font-bold border-b border-orange-400/50">3 urgent actions</span>. Delivery efficiency is up 12% this week.
            </p>
          </div>
          <div className="flex gap-3">
             <div className="bg-stone-800/50 backdrop-blur-sm p-4 rounded-xl text-center border border-stone-700 hover:border-orange-500/50 transition-colors cursor-pointer group" onClick={() => setActiveView('leads')}>
                <div className="text-2xl font-bold text-orange-400">3</div>
                <div className="text-xs text-stone-400">Hot Leads</div>
             </div>
             <button onClick={() => setActiveView('orders')} className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-4 rounded-xl font-medium shadow-lg shadow-amber-900/20 flex flex-col items-center justify-center transition-all hover:scale-105">
                <Truck className="w-6 h-6 mb-1" />
                <span className="text-xs">Dispatch Board</span>
             </button>
          </div>
        </div>
        <div className="absolute -right-20 -top-40 w-96 h-96 bg-stone-800 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center justify-between">
          <div><p className="text-stone-500 text-sm font-medium">Revenue (MTD)</p><p className="text-2xl font-bold text-stone-900 mt-1">₹ 24.5L</p></div>
          <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">+8.4%</span>
        </Card>
        <Card className="flex items-center justify-between">
          <div><p className="text-stone-500 text-sm font-medium">New Orders</p><p className="text-2xl font-bold text-stone-900 mt-1">12</p></div>
          <span className="text-stone-400 text-xs">4 Pending</span>
        </Card>
        <Card className="flex items-center justify-between">
          <div><p className="text-stone-500 text-sm font-medium">Active Leads</p><p className="text-2xl font-bold text-stone-900 mt-1">28</p></div>
          <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">High Interest</span>
        </Card>
        <Card className="flex items-center justify-between">
          <div><p className="text-stone-500 text-sm font-medium">Inventory Value</p><p className="text-2xl font-bold text-stone-900 mt-1">₹ 1.2Cr</p></div>
          <span className="bg-rose-100 text-rose-700 text-xs px-2 py-1 rounded-full">2 Low Stock</span>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4"><h3 className="font-serif text-lg text-stone-800">Sales Performance</h3><div className="flex gap-2"><Button size="sm" variant="outline" className="text-xs h-8">Last 30 Days</Button></div></div>
          <Chart />
        </Card>
        <Card>
          <h3 className="font-serif text-lg text-stone-800 mb-4">Urgent Tasks</h3>
          <div className="space-y-3">
            <div className="p-3 bg-rose-50 border border-rose-100 rounded-lg flex gap-3"><AlertCircle className="w-5 h-5 text-rose-500 shrink-0" /><div><p className="text-sm font-medium text-stone-900">Confirm Delivery #ORD-204</p><Button size="sm" variant="outline" className="mt-2 bg-white text-rose-600 border-rose-200">Call Driver</Button></div></div>
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex gap-3"><Clock className="w-5 h-5 text-amber-500 shrink-0" /><div><p className="text-sm font-medium text-stone-900">Quote Approval</p><Button size="sm" variant="outline" className="mt-2 bg-white text-amber-700 border-amber-200">Follow Up</Button></div></div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const LeadsCRM = ({ leads }) => {
  const [viewMode, setViewMode] = useState('kanban'); 
  const columns = ['Enquiry', 'Quotation', 'Negotiation', 'Confirmed'];
  const getLeadsByStage = (stage) => leads.filter(l => l.stage.includes(stage));
  const getStageBadgeType = (stage) => {
    switch(stage) { case 'Enquiry': return 'info'; case 'Quotation': return 'warning'; case 'Negotiation': return 'purple'; case 'Confirmed': return 'success'; default: return 'neutral'; }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div><h2 className="text-2xl font-serif text-stone-800">Leads & CRM</h2><p className="text-stone-500 text-sm">Manage your pipeline effectively</p></div>
        <div className="flex gap-2"><div className="bg-stone-100 rounded-lg p-1 flex"><button onClick={() => setViewMode('kanban')} className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 ${viewMode === 'kanban' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500'}`}><LayoutGrid className="w-4 h-4" /> Kanban</button><button onClick={() => setViewMode('list')} className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 ${viewMode === 'list' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500'}`}><ListIcon className="w-4 h-4" /> List</button></div></div>
      </div>
      {viewMode === 'kanban' ? (
        <div className="flex-1 overflow-x-auto overflow-y-hidden"><div className="flex gap-4 min-w-[1000px] h-full pb-4">{columns.map(col => { const colLeads = getLeadsByStage(col); return ( <div key={col} className="w-80 flex-shrink-0 flex flex-col bg-stone-100/50 rounded-xl border border-stone-200 p-3 h-full"><div className="flex justify-between items-center mb-3 px-1"><h3 className="font-medium text-stone-700 flex items-center gap-2"><span className={`w-2.5 h-2.5 rounded-full ${col === 'Confirmed' ? 'bg-emerald-500' : col === 'Negotiation' ? 'bg-purple-500' : col === 'Quotation' ? 'bg-amber-500' : 'bg-blue-500'}`}></span>{col}</h3><span className="text-xs text-stone-500 font-bold bg-white border border-stone-200 px-2 py-0.5 rounded-full">{colLeads.length}</span></div><div className="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar">{colLeads.map(lead => (<div key={lead.id} className="bg-white p-4 rounded-lg shadow-sm border border-stone-200 hover:shadow-md transition-all cursor-pointer group relative">{lead.isHot && (<span className="absolute top-3 right-3 px-1.5 py-0.5 bg-rose-50 text-rose-600 text-[10px] font-bold uppercase tracking-wide rounded border border-rose-100">HOT</span>)}<div className="text-[10px] uppercase tracking-wider font-bold text-stone-400 mb-1">{lead.source}</div><h4 className="font-medium text-stone-900 mb-1">{lead.name}</h4><p className="text-xs text-stone-500 mb-3">{lead.product} • Est. ₹{(lead.value/100000).toFixed(1)}L</p><div className="flex items-center justify-between pt-3 border-t border-stone-50"><span className="text-xs text-stone-400 font-medium">{lead.time}</span></div></div>))}<button className="w-full py-3 text-sm text-stone-400 border border-dashed border-stone-300 rounded-lg hover:border-amber-400 hover:text-amber-600 hover:bg-amber-50 transition-all flex items-center justify-center gap-2"><Plus className="w-4 h-4" /> Add Lead</button></div></div>)})}</div></div>
      ) : (
        <div className="flex-1 bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead className="bg-stone-50 text-stone-600 font-medium border-b border-stone-200"><tr><th className="px-6 py-4">Customer Name</th><th className="px-6 py-4">Stage</th><th className="px-6 py-4">Value</th><th className="px-6 py-4">Source</th><th className="px-6 py-4">Product Interest</th><th className="px-6 py-4">Last Updated</th><th className="px-6 py-4 text-right">Action</th></tr></thead><tbody className="divide-y divide-stone-100">{leads.map((lead) => (<tr key={lead.id} className="hover:bg-stone-50 transition-colors group"><td className="px-6 py-4"><div className="font-medium text-stone-900">{lead.name}</div><div className="text-xs text-stone-400">{lead.phone}</div></td><td className="px-6 py-4"><Badge type={getStageBadgeType(lead.stage)}>{lead.stage}</Badge></td><td className="px-6 py-4 font-medium text-stone-900">₹{lead.value.toLocaleString()}</td><td className="px-6 py-4 text-stone-500">{lead.source}</td><td className="px-6 py-4 text-stone-500">{lead.product}</td><td className="px-6 py-4 text-stone-400 text-xs">{lead.time}</td><td className="px-6 py-4 text-right"><div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><button className="p-2 hover:bg-emerald-50 text-emerald-600 rounded-lg"><Phone className="w-4 h-4" /></button><button className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg"><Edit className="w-4 h-4" /></button></div></td></tr>))}</tbody></table></div></div>
      )}
    </div>
  );
};

const QuoteGenerator = ({ products }) => {
  const [items, setItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const addItem = () => { const product = products.find(p => p.id === selectedProduct); if (!product) return; setItems([...items, { ...product, qty: 100 }]); setSelectedProduct(''); };
  const removeItem = (idx) => { const newItems = [...items]; newItems.splice(idx, 1); setItems(newItems); };
  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.price), 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst + 2500; 

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-10">
        <div className="mb-6"><h2 className="text-2xl font-serif text-stone-800">New Quotation</h2><p className="text-stone-500 text-sm">Create professional PDF quotes in seconds.</p></div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6"><Card className="space-y-4"><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-stone-700 mb-1">Customer</label><select className="w-full rounded-lg border-stone-200 text-sm p-2.5 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50"><option>Select Lead...</option><option>Ramesh Gupta</option></select></div><div><label className="block text-sm font-medium text-stone-700 mb-1">Project Reference</label><input type="text" className="w-full rounded-lg border-stone-200 text-sm p-2.5 bg-stone-50 outline-none focus:ring-2 focus:ring-amber-100" placeholder="e.g. Villa 45 Flooring" /></div></div><div className="pt-4 border-t border-stone-100"><div className="flex gap-2 mb-4"><select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)} className="flex-1 rounded-lg border-stone-200 text-sm p-2.5 bg-stone-50 outline-none focus:ring-2 focus:ring-amber-100"><option value="">Select Product...</option>{products.map(p => <option key={p.id} value={p.id}>{p.name} (₹{p.price}/ft)</option>)}</select><Button onClick={addItem} size="md" icon={Plus}>Add Item</Button></div><div className="bg-stone-50 rounded-lg border border-stone-200 overflow-hidden"><table className="w-full text-sm text-left"><thead className="bg-stone-100 text-stone-600 font-medium"><tr><th className="px-4 py-2">Product</th><th className="px-4 py-2 w-24">Qty (Sq.ft)</th><th className="px-4 py-2 text-right">Price</th><th className="px-4 py-2 text-right">Total</th><th className="px-4 py-2 w-10"></th></tr></thead><tbody className="divide-y divide-stone-200">{items.length === 0 ? (<tr><td colSpan={5} className="p-8 text-center text-stone-400 border-dashed border-2 border-stone-200 m-2 rounded bg-white">No items added yet</td></tr>) : items.map((item, idx) => (<tr key={idx} className="bg-white"><td className="px-4 py-2 font-medium text-stone-800">{item.name}</td><td className="px-4 py-2"><input type="number" defaultValue={item.qty} className="w-16 p-1 border border-stone-300 rounded text-right" /></td><td className="px-4 py-2 text-right text-stone-600">₹{item.price}</td><td className="px-4 py-2 text-right font-bold text-stone-900">₹{(item.price * item.qty).toLocaleString()}</td><td className="px-4 py-2 text-center"><button onClick={() => removeItem(idx)} className="text-stone-400 hover:text-rose-500"><X className="w-4 h-4" /></button></td></tr>))}</tbody></table></div></div></Card></div>
        <div className="space-y-4"><Card><h3 className="font-medium text-stone-800 mb-4">Summary</h3><div className="space-y-2 text-sm text-stone-600"><div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div><div className="flex justify-between"><span>GST (18%)</span><span>₹{gst.toLocaleString()}</span></div><div className="flex justify-between"><span>Loading/Freight</span><span>₹2,500</span></div><div className="pt-3 mt-3 border-t border-stone-200 flex justify-between font-bold text-lg text-stone-900"><span>Total</span><span>₹{total.toLocaleString()}</span></div></div><div className="mt-6 space-y-3"><Button className="w-full bg-emerald-600 hover:bg-emerald-700 border-transparent" icon={Send} onClick={() => alert("Sent to customer via WhatsApp API!")}>Send via WhatsApp</Button><Button variant="outline" className="w-full" icon={Download}>Download PDF</Button></div></Card></div>
      </div>
    </div>
  );
};

const OrdersDispatch = ({ orders, trucks }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div><h2 className="text-2xl font-serif text-stone-800">Dispatch Board</h2><p className="text-stone-500 text-sm">Manage fleet and order fulfillment</p></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4"><div className="flex justify-between items-center"><h3 className="font-medium text-stone-700">Pending Dispatch</h3><span className="text-xs bg-stone-200 text-stone-700 px-2 py-1 rounded-full">{orders.length} Orders</span></div>{orders.map(order => (<Card key={order.id} padding="p-4" className="cursor-move hover:border-amber-400 transition-colors group"><div className="flex justify-between items-start mb-2"><div><div className="flex items-center gap-2 mb-1"><span className="font-mono text-xs font-bold text-stone-500">{order.id}</span>{order.status === 'Dispatching' ? (<Badge type="hot">DISPATCHING</Badge>) : (<Badge>PENDING</Badge>)}</div><h4 className="font-medium text-stone-900">{order.customer}</h4><p className="text-xs text-stone-500">{order.items}</p></div><div className="text-right"><span className="text-xs font-bold text-stone-700 block">{order.weight}</span></div></div>{order.status === 'Dispatching' && (<div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between"><div className="flex items-center gap-2 text-xs text-stone-600"><Truck className="w-3 h-3" /><span>{order.vehicle}</span></div><span className="text-xs text-emerald-600 font-medium">Driver: {order.driver}</span></div>)}</Card>))}</div>
        <div className="space-y-4"><div className="flex justify-between items-center"><h3 className="font-medium text-stone-700">Fleet Status</h3><span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">3 Trucks Available</span></div>{trucks.map(truck => (<Card key={truck.id} padding="p-4"><div className="flex justify-between items-start mb-4"><div className="flex items-center gap-3"><div className={`p-2 rounded-lg ${truck.status === 'Available' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}><Truck className="w-5 h-5" /></div><div><h4 className="font-medium text-sm text-stone-900">{truck.name}</h4><p className="text-xs text-stone-500">Capacity: {truck.capacity}</p></div></div><Badge type={truck.status === 'Available' ? 'success' : 'warning'}>{truck.status}</Badge></div><div className="space-y-1"><div className="flex justify-between text-xs text-stone-500"><span>Load Status</span><span>{truck.load}%</span></div><div className="h-2 w-full bg-stone-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${truck.load > 90 ? 'bg-rose-500' : 'bg-stone-800'}`} style={{ width: `${truck.load}%` }}></div></div></div>{truck.status === 'Available' && (<div className="mt-4 pt-4 border-t border-dashed border-stone-200 text-center"><p className="text-xs text-stone-400 mb-2">Drag orders here to assign</p><Button size="sm" variant="secondary" className="w-full">Assign Order</Button></div>)}</Card>))}</div>
      </div>
    </div>
  );
};

const Inventory = ({ products }) => {
  return (
    <div className="space-y-6">
        <div className="flex justify-between items-end"><div><h2 className="text-2xl font-serif text-stone-800">Inventory Management</h2><p className="text-stone-500 text-sm">Real-time stock tracking</p></div><div className="flex gap-2"><Button size="sm" variant="outline" icon={Download}>Export</Button><Button size="sm" icon={Plus}>Add Stock</Button></div></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Card padding="p-4"><p className="text-xs text-stone-500 uppercase tracking-wide">Total Stock Value</p><p className="text-xl font-bold text-stone-900">₹ 1.24 Cr</p></Card><Card padding="p-4"><p className="text-xs text-stone-500 uppercase tracking-wide">Low Stock SKUs</p><p className="text-xl font-bold text-rose-600">2</p></Card></div>
        <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm"><table className="w-full text-sm text-left"><thead className="bg-stone-50 text-stone-600 font-medium border-b border-stone-200"><tr><th className="px-6 py-3">Product Name</th><th className="px-6 py-3">Category</th><th className="px-6 py-3 text-right">Stock (Sq.ft)</th><th className="px-6 py-3 text-right">Reserved</th><th className="px-6 py-3 text-right">Price/ft</th><th className="px-6 py-3">Status</th></tr></thead><tbody className="divide-y divide-stone-100">{products.map(p => (<tr key={p.id} className="hover:bg-stone-50 transition-colors group"><td className="px-6 py-4"><div className="flex items-center gap-3"><img src={p.image} alt="" className="w-10 h-10 rounded-md object-cover bg-stone-200 border border-stone-200" /><div><p className="font-medium text-stone-900">{p.name}</p><p className="text-xs text-stone-400">{p.id}</p></div></div></td><td className="px-6 py-4 text-stone-600">{p.category}</td><td className="px-6 py-4 text-right font-medium text-stone-900">{p.stock.toLocaleString()}</td><td className="px-6 py-4 text-right text-stone-500">0</td><td className="px-6 py-4 text-right text-stone-600">₹{p.price}</td><td className="px-6 py-4"><Badge type={p.status === 'In Stock' ? 'success' : 'danger'}>{p.status}</Badge></td></tr>))}</tbody></table></div>
    </div>
  );
};

const Catalogue = ({ products }) => {
    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center"><h2 className="text-2xl font-serif text-stone-800">Product Catalogue</h2><Button icon={Plus}>Add Product</Button></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{products.map(p => (<div key={p.id} className="group bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-lg transition-all duration-300"><div className="aspect-[4/3] bg-stone-100 relative overflow-hidden"><img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /><div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"><button className="p-2 bg-white/90 rounded-full shadow-sm hover:bg-white"><MoreVertical className="w-4 h-4 text-stone-600" /></button></div></div><div className="p-4"><div className="flex justify-between items-start mb-2"><h3 className="font-medium text-stone-900">{p.name}</h3><span className="text-amber-700 font-bold text-sm">₹{p.price}/ft</span></div><p className="text-xs text-stone-500 mb-4">{p.category}</p><div className="flex gap-2"><Button size="sm" variant="secondary" className="flex-1" icon={Edit}>Edit</Button><Button size="sm" variant="primary" className="flex-1" icon={Share2}>Share</Button></div></div></div>))}</div>
        </div>
    );
};

// --- MAIN APP ---

const StoneGrowthApp = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [showNewLeadModal, setShowNewLeadModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const [products] = useState(PRODUCTS);
  const [leads] = useState(INITIAL_LEADS);
  const [orders] = useState(INITIAL_ORDERS);
  const [trucks] = useState(TRUCKS);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'expenses', label: 'Money & Sites', icon: Wallet },
    { id: 'leads', label: 'Leads & CRM', icon: Users, badge: 2 },
    { id: 'quotes', label: 'Quotes', icon: FileText },
    { id: 'orders', label: 'Orders & Dispatch', icon: Package },
    { id: 'inventory', label: 'Inventory', icon: Grid },
    { id: 'catalogue', label: 'Catalogue', icon: Grid },
  ];

  return (
    <div className="flex h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-100">
      {mobileMenuOpen && (<div className="fixed inset-0 z-40 bg-stone-900/50 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>)}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1a1a1a] text-stone-400 flex flex-col transition-transform duration-300 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-stone-800"><div className="flex items-center gap-2 text-white"><div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center font-bold font-serif text-lg">S</div><div><h1 className="font-serif text-lg leading-tight tracking-wide">StoneGrowth</h1><p className="text-[10px] tracking-widest uppercase opacity-50">Operating System</p></div></div></div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">{menuItems.map(item => (<button key={item.id} onClick={() => { setActiveView(item.id); setMobileMenuOpen(false); }} className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeView === item.id ? 'bg-gradient-to-r from-stone-800 to-transparent text-white border-l-4 border-amber-600' : 'hover:bg-stone-800/50 hover:text-stone-200'}`}><div className="flex items-center gap-3"><item.icon className={`w-5 h-5 ${activeView === item.id ? 'text-amber-500' : 'opacity-70'}`} />{item.label}</div>{item.badge && (<span className="bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>)}</button>))}</nav>
        <div className="p-4 border-t border-stone-800"><div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-stone-800/50 border border-stone-700"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Admin" className="w-8 h-8 rounded-full border border-stone-600" /><div className="flex-1 min-w-0"><p className="text-sm font-medium text-white truncate">Abhi Sharma</p><p className="text-xs text-stone-500 truncate">Owner / Admin</p></div><button className="text-stone-500 hover:text-white"><MoreVertical className="w-4 h-4" /></button></div></div>
      </aside>
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-4 lg:px-8 flex-shrink-0">
          <div className="flex items-center gap-4"><button className="lg:hidden p-2 text-stone-600" onClick={() => setMobileMenuOpen(true)}><Menu className="w-6 h-6" /></button><div className="hidden md:block"><h2 className="text-lg font-serif text-stone-800">{menuItems.find(i => i.id === activeView)?.label}</h2><p className="text-xs text-stone-400">Tuesday, 02 Dec 2025</p></div></div>
          <div className="flex items-center gap-3 md:gap-6"><div className="relative hidden md:block"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" /><input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm w-64 focus:ring-2 focus:ring-stone-200 focus:outline-none transition-all" /></div><button className="relative p-2 text-stone-500 hover:bg-stone-50 rounded-full transition-colors"><Bell className="w-5 h-5" /></button><Button size="sm" icon={Plus} onClick={() => setShowNewLeadModal(true)}>New Lead</Button></div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-stone-50/50">
           {activeView === 'dashboard' && <Dashboard setActiveView={setActiveView} />}
           {activeView === 'expenses' && <MoneyTracker />}
           {activeView === 'leads' && <LeadsCRM leads={leads} />}
           {activeView === 'quotes' && <QuoteGenerator products={products} />}
           {activeView === 'orders' && <OrdersDispatch orders={orders} trucks={trucks} />}
           {activeView === 'inventory' && <Inventory products={products} />}
           {activeView === 'catalogue' && <Catalogue products={products} />}
        </div>
      </main>
      {showNewLeadModal && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in"><div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6"><div className="flex justify-between items-center mb-4"><h3 className="text-lg font-bold text-stone-800">Add New Lead</h3><button onClick={() => setShowNewLeadModal(false)}><X className="w-5 h-5 text-stone-400" /></button></div><div className="space-y-4"><div><label className="block text-sm font-medium text-stone-700 mb-1">Customer Name</label><input type="text" className="w-full border border-stone-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500" placeholder="e.g. Rahul Kumar" /></div><div className="pt-2 flex gap-3"><Button className="flex-1" onClick={() => { setShowNewLeadModal(false); showNotification("Lead Added Successfully"); }}>Save Lead</Button><Button variant="outline" className="flex-1" onClick={() => setShowNewLeadModal(false)}>Cancel</Button></div></div></div></div>)}
      {notification && (<div className="fixed bottom-6 right-6 bg-stone-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up z-50"><CheckCircle2 className="w-5 h-5 text-emerald-400" /><span className="text-sm font-medium">{notification}</span></div>)}
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #d6d3d1; border-radius: 20px; }
      `}</style>
    </div>
  );
};

export default StoneGrowthApp;
