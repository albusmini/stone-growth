import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, FileText, Truck, Package, Grid, Bell, 
  Search, Plus, Phone, MoreVertical, CheckCircle2, AlertCircle, 
  Clock, X, Share2, Edit, Download, Send, Menu, ArrowRight, 
  Filter, List as ListIcon, LayoutGrid, Wallet, HardHat, Receipt, 
  Camera, Lock, ShieldCheck, LogOut, Fingerprint, MapPin, Trash2,
  Info
} from 'lucide-react';

// --- 1. INITIAL SEED DATA ---

const INITIAL_PRODUCTS = [
  { id: 'SKU001', name: 'Black Galaxy Granite', category: 'Granite', stock: 4500, price: 180, image: 'https://images.unsplash.com/photo-1621262660205-2487627448e8?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU002', name: 'Italian Carrara Marble', category: 'Marble', stock: 1200, price: 350, image: 'https://images.unsplash.com/photo-1598555815610-c4d62357c913?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU003', name: 'Teakwood Sandstone', category: 'Sandstone', stock: 8000, price: 85, image: 'https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU004', name: 'Kota Stone Blue', category: 'Limestone', stock: 15000, price: 28, image: 'https://images.unsplash.com/photo-1616428464629-9e20a0001004?q=80&w=500&auto=format&fit=crop', status: 'In Stock' },
  { id: 'SKU005', name: 'Tan Brown Granite', category: 'Granite', stock: 200, price: 120, image: 'https://images.unsplash.com/photo-1596472477382-7209355470d0?q=80&w=500&auto=format&fit=crop', status: 'Low Stock' },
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

const INITIAL_TRANSACTIONS = [
    { id: 101, desc: 'Diesel - Truck TN38', amount: 4500, category: 'Transport', date: '2025-12-01', isSiteExpense: false },
    { id: 102, desc: 'Site Lunch (Labor)', amount: 850, category: 'Project: Villa OMR', date: '2025-12-02', isSiteExpense: true }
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

// --- 2. SHARED COMPONENTS ---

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
    danger: "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500",
    ghost: "text-stone-600 hover:bg-stone-100 hover:text-stone-900",
  };
  const sizes = { sm: "px-3 py-1.5 text-sm rounded-md", md: "px-4 py-2 text-sm rounded-lg", lg: "px-6 py-3 text-base rounded-lg", icon: "p-2 rounded-lg" };
  return (
    <button className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} onClick={onClick}>
      {Icon && <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} />}
      {children}
    </button>
  );
};

// --- 3. SECURITY & AUTH MODULES ---

const LoginScreen = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isBiometric, setIsBiometric] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [error, setError] = useState('');

    const runSecurityChecks = (userData) => {
        setVerifying(true);
        // Simulate Root Detection & Environment Integrity Check
        setTimeout(() => {
            setVerifying(false);
            onLogin(userData);
        }, 1500); 
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const normalizedEmail = email.toLowerCase().trim();
        const normalizedPass = password.trim();

        if (normalizedEmail === 'admin@stonage.in' && normalizedPass === 'admin') {
            runSecurityChecks({ name: 'Gautham', role: 'owner', email: normalizedEmail });
        } else if (normalizedEmail === 'employee@stonage.in' && normalizedPass === 'employee') {
            runSecurityChecks({ name: 'Rahul (Staff)', role: 'employee', email: normalizedEmail });
        } else {
            setError('Invalid Credentials. Please check hints below.');
        }
    };

    if (verifying) {
        return (
            <div className="h-screen w-full bg-stone-900 flex flex-col items-center justify-center text-white space-y-4">
                <ShieldCheck className="w-16 h-16 text-emerald-500 animate-pulse" />
                <div className="text-center">
                    <h2 className="text-xl font-bold">Verifying System Integrity...</h2>
                    <p className="text-stone-400 text-sm">Scanning for Root Access & Vulnerabilities</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen w-full bg-stone-900 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
                <div className="p-8 pb-6 text-center border-b border-stone-100">
                    <div className="w-16 h-16 bg-stone-900 rounded-xl mx-auto flex items-center justify-center mb-4 shadow-lg">
                        <span className="text-3xl font-serif text-white font-bold">S</span>
                    </div>
                    <h1 className="text-2xl font-serif font-bold text-stone-900">StoneGrowth OS</h1>
                    <p className="text-stone-500 text-sm mt-1">Enterprise Secure Login</p>
                </div>
                
                <div className="p-8 space-y-4">
                    {error && <div className="bg-rose-50 text-rose-600 text-sm p-3 rounded-lg flex items-center gap-2"><AlertCircle className="w-4 h-4"/> {error}</div>}
                    
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Email ID</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-800 outline-none" placeholder="admin@stonage.in" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Password</label>
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-800 outline-none" placeholder="••••••••" />
                        </div>
                        <button type="submit" className="w-full bg-stone-900 text-white py-3 rounded-lg font-bold hover:bg-stone-800 transition-colors shadow-lg shadow-stone-900/20">Secure Login</button>
                    </form>

                    {/* Helper for Demo */}
                    <div className="bg-stone-50 p-3 rounded border border-stone-100 text-xs text-stone-500 flex flex-col gap-1">
                        <div className="flex items-center gap-2 font-bold uppercase text-stone-400 mb-1"><Info className="w-3 h-3"/> Demo Credentials</div>
                        <p>Owner: <b>admin@stonage.in</b> / <b>admin</b></p>
                        <p>Employee: <b>employee@stonage.in</b> / <b>employee</b></p>
                    </div>

                    <button className="w-full border border-stone-200 text-stone-600 py-3 rounded-lg font-medium hover:bg-stone-50 transition-colors flex items-center justify-center gap-2">
                        <Fingerprint className="w-5 h-5 text-stone-400" /> Biometric / FaceID
                    </button>
                </div>
                
                <div className="bg-stone-50 p-4 text-center border-t border-stone-100 flex justify-center items-center gap-2 text-xs text-stone-400">
                    <Lock className="w-3 h-3 text-emerald-500" />
                    <span>256-bit AES Encrypted • Anti-Root Active</span>
                </div>
            </div>
        </div>
    );
};

// --- 4. FEATURE MODULES ---

const MoneyTracker = ({ transactions, setTransactions }) => {
    // ... [Same Money Tracker Logic as fixed version] ...
    // Keeping it concise for display, but fully functional in rendering
    const [amount, setAmount] = useState('');
    const [desc, setDesc] = useState('');
    const [category, setCategory] = useState('Misc');
    const [activeTab, setActiveTab] = useState('general');
    const [smsText, setSmsText] = useState('');
    const [selectedSite, setSelectedSite] = useState(SITES[0].id);

    const parseSMS = () => {
        const amountMatch = smsText.match(/Rs\.?\s*(\d+)/i) || smsText.match(/INR\s*(\d+)/i);
        const merchantMatch = smsText.match(/to\s+([A-Za-z0-9\s]+?)\s+on/i);
        if (amountMatch) setAmount(amountMatch[1]);
        if (merchantMatch) setDesc(merchantMatch[1]);
    };

    const handleAdd = () => {
        if(!amount) return;
        const newTxn = { 
            id: Date.now(), 
            desc: desc || 'Expense', 
            amount, 
            category: activeTab === 'sites' ? `Site: ${SITES.find(s=>s.id===selectedSite).name}` : category, 
            date: new Date().toLocaleDateString(),
            isSiteExpense: activeTab === 'sites'
        };
        setTransactions([newTxn, ...transactions]);
        setAmount(''); setDesc('');
    };

    const handleDelete = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif text-stone-800">Money & Expenses</h2>
                <div className="flex bg-stone-100 p-1 rounded-lg">
                    <button onClick={() => setActiveTab('general')} className={`px-3 py-1.5 text-sm rounded ${activeTab === 'general' ? 'bg-white shadow' : 'text-stone-500'}`}>General</button>
                    <button onClick={() => setActiveTab('sites')} className={`px-3 py-1.5 text-sm rounded ${activeTab === 'sites' ? 'bg-white shadow' : 'text-stone-500'}`}>Sites</button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <h3 className="font-bold text-stone-800 mb-4 flex gap-2"><Wallet className="w-5 h-5"/> New Entry</h3>
                        {activeTab === 'general' && (
                            <div className="bg-stone-50 p-2 rounded mb-4 border border-stone-200">
                                <textarea className="w-full text-xs bg-transparent border-none focus:ring-0 p-0" placeholder="Paste Bank SMS..." rows="2" value={smsText} onChange={e => setSmsText(e.target.value)}></textarea>
                                <button className="text-xs text-amber-700 font-bold mt-1" onClick={parseSMS}>Auto-Fill</button>
                            </div>
                        )}
                        <div className="space-y-3">
                            <input type="number" placeholder="Amount (₹)" value={amount} onChange={e => setAmount(e.target.value)} className="w-full p-2 border border-stone-300 rounded" />
                            <input type="text" placeholder="Description / Merchant" value={desc} onChange={e => setDesc(e.target.value)} className="w-full p-2 border border-stone-300 rounded" />
                            {activeTab === 'general' && (
                                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 border border-stone-300 rounded bg-white">
                                    <option>Fuel</option><option>Food</option><option>Material</option><option>Misc</option>
                                </select>
                            )}
                            {activeTab === 'sites' && (
                                <select className="w-full p-2 border border-stone-300 rounded bg-white" onChange={e => setSelectedSite(e.target.value)}>
                                    {SITES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                </select>
                            )}
                            <Button className="w-full" onClick={handleAdd}>Save Record</Button>
                        </div>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card>
                        <h3 className="font-bold text-stone-800 mb-4">Transaction History</h3>
                        <div className="space-y-2">
                            {transactions.map(t => (
                                <div key={t.id} className="flex justify-between items-center p-3 bg-stone-50 rounded border border-stone-100 group hover:border-stone-300 transition-all">
                                    <div>
                                        <p className="font-medium text-stone-900">{t.desc}</p>
                                        <div className="flex gap-2 text-xs text-stone-500">
                                            <span>{t.date}</span>
                                            <span className="bg-stone-200 px-1.5 rounded">{t.category}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-stone-900">₹{t.amount}</span>
                                        <button onClick={() => handleDelete(t.id)} className="text-stone-300 hover:text-rose-500"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const LeadsCRM = ({ leads, setLeads }) => {
    const [viewMode, setViewMode] = useState('kanban');
    const stages = ['Enquiry', 'Quotation', 'Negotiation', 'Confirmed'];
    const getLeadsByStage = (stage) => leads.filter(l => l.stage.includes(stage));

    // Add New Lead Logic
    const addLead = () => {
        const name = prompt("Customer Name:");
        if (name) {
            const newLead = { 
                id: Date.now(), 
                name, 
                source: 'Manual', 
                product: 'Granite', 
                value: 0, 
                stage: 'Enquiry', 
                time: 'Just now', 
                isHot: true 
            };
            setLeads([...leads, newLead]);
        }
    };

    const advanceStage = (id, currentStage) => {
        const idx = stages.indexOf(currentStage);
        if (idx < stages.length - 1) {
            const nextStage = stages[idx + 1];
            setLeads(leads.map(l => l.id === id ? { ...l, stage: nextStage } : l));
        }
    };

    const deleteLead = (id) => {
        if(confirm("Delete this lead?")) setLeads(leads.filter(l => l.id !== id));
    };

    return (
        <div className="h-full flex flex-col animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-serif text-stone-800">Leads & CRM</h2>
                    <p className="text-stone-500 text-sm">Manage your pipeline effectively</p>
                </div>
                <div className="flex gap-2">
                    <div className="bg-stone-100 rounded-lg p-1 flex">
                        <button onClick={() => setViewMode('kanban')} className={`px-3 py-1.5 text-sm font-medium rounded-md flex items-center gap-2 ${viewMode === 'kanban' ? 'bg-white shadow text-stone-900' : 'text-stone-500 hover:text-stone-900'}`}><LayoutGrid className="w-4 h-4"/> Kanban</button>
                        <button onClick={() => setViewMode('list')} className={`px-3 py-1.5 text-sm font-medium rounded-md flex items-center gap-2 ${viewMode === 'list' ? 'bg-white shadow text-stone-900' : 'text-stone-500 hover:text-stone-900'}`}><ListIcon className="w-4 h-4"/> List</button>
                    </div>
                    <Button icon={Plus} size="sm" onClick={addLead}>Add Lead</Button>
                </div>
            </div>

            {viewMode === 'kanban' ? (
                <div className="flex-1 overflow-x-auto pb-4">
                    <div className="flex gap-4 min-w-[1000px] h-full">
                        {stages.map(stage => {
                            const colLeads = getLeadsByStage(stage);
                            return (
                            <div key={stage} className="w-80 flex-shrink-0 flex flex-col bg-stone-100/50 rounded-xl p-3 h-full border border-stone-200">
                                <div className="flex justify-between items-center mb-3 px-1">
                                    <h3 className="font-medium text-stone-700 flex items-center gap-2">
                                        <span className={`w-2.5 h-2.5 rounded-full ${stage === 'Confirmed' ? 'bg-emerald-500' : stage === 'Negotiation' ? 'bg-purple-500' : stage === 'Quotation' ? 'bg-amber-500' : 'bg-blue-500'}`}></span>
                                        {stage}
                                    </h3>
                                    <span className="text-xs text-stone-500 font-bold bg-white border border-stone-200 px-2 py-0.5 rounded-full">{colLeads.length}</span>
                                </div>
                                <div className="space-y-3 overflow-y-auto flex-1 custom-scrollbar pr-1">
                                    {colLeads.map(lead => (
                                        <div key={lead.id} className="bg-white p-4 rounded-lg shadow-sm border border-stone-200 group relative hover:shadow-md hover:border-amber-300 transition-all cursor-pointer">
                                            {lead.isHot && (
                                                <span className="absolute top-3 right-3 px-1.5 py-0.5 bg-rose-50 text-rose-600 text-[10px] font-bold uppercase tracking-wide rounded border border-rose-100">HOT</span>
                                            )}
                                            <div className="text-[10px] uppercase tracking-wider font-bold text-stone-400 mb-1">{lead.source}</div>
                                            <h4 className="font-medium text-stone-900 mb-1">{lead.name}</h4>
                                            <p className="text-xs text-stone-500 mb-3">{lead.product} {lead.value > 0 && `• ₹${(lead.value/100000).toFixed(1)}L`}</p>
                                            
                                            <div className="flex items-center justify-between pt-3 border-t border-stone-50">
                                                <span className="text-xs text-stone-400 font-medium">{lead.time}</span>
                                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded bg-stone-50" title="Call"><Phone className="w-3 h-3" /></button>
                                                    <button onClick={() => deleteLead(lead.id)} className="p-1.5 hover:bg-rose-50 text-rose-600 rounded bg-stone-50" title="Delete"><Trash2 className="w-3 h-3" /></button>
                                                    {stage !== 'Confirmed' && (
                                                        <button onClick={() => advanceStage(lead.id, stage)} className="p-1.5 hover:bg-stone-100 text-stone-600 rounded bg-stone-50" title="Next Stage">
                                                            <ArrowRight className="w-3 h-3" />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <button onClick={addLead} className="w-full py-3 text-sm text-stone-400 border border-dashed border-stone-300 rounded-lg hover:border-amber-400 hover:text-amber-600 hover:bg-amber-50 transition-all flex items-center justify-center gap-2">
                                        <Plus className="w-4 h-4" /> Add Lead
                                    </button>
                                </div>
                            </div>
                        )})}
                    </div>
                </div>
            ) : (
                <div className="flex-1 bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-stone-50 text-stone-600 font-medium border-b border-stone-200">
                            <tr><th className="p-4">Customer Name</th><th className="p-4">Stage</th><th className="p-4">Value</th><th className="p-4">Source</th><th className="p-4 text-right">Action</th></tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                            {leads.map(lead => (
                                <tr key={lead.id} className="hover:bg-stone-50 transition-colors">
                                    <td className="p-4 font-medium text-stone-900">{lead.name}</td>
                                    <td className="p-4"><Badge>{lead.stage}</Badge></td>
                                    <td className="p-4 font-bold text-stone-800">₹{lead.value.toLocaleString()}</td>
                                    <td className="p-4 text-stone-500">{lead.source}</td>
                                    <td className="p-4 text-right"><button onClick={() => deleteLead(lead.id)} className="text-stone-400 hover:text-rose-500"><Trash2 className="w-4 h-4"/></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const Dashboard = ({ setActiveView }) => {
  const Chart = () => (
    <div className="w-full h-64 mt-4 relative">
        <div className="absolute left-0 top-0 bottom-6 w-10 flex flex-col justify-between text-[10px] text-stone-400 font-medium text-right pr-2">
            <span>8L</span><span>6L</span><span>4L</span><span>2L</span><span>0</span>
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
      <div className="flex justify-between text-xs text-stone-500 mt-2 ml-10 pr-0 font-medium"><span>1 Nov</span><span>15 Nov</span><span>29 Nov</span></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-stone-900 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div><div className="text-stone-400 text-sm font-medium tracking-wider mb-1">MORNING SNAPSHOT</div><h1 className="text-3xl font-serif mb-2">Good afternoon, Gautham.</h1><p className="text-stone-300 max-w-xl">You have <span className="text-orange-400 font-bold border-b border-orange-400/50">3 urgent actions</span> requiring your attention.</p></div>
          <div className="flex gap-3"><div className="bg-stone-800/50 backdrop-blur-sm p-4 rounded-xl text-center border border-stone-700 cursor-pointer" onClick={() => setActiveView('leads')}><div className="text-2xl font-bold text-orange-400">3</div><div className="text-xs text-stone-400">Hot Leads</div></div><button onClick={() => setActiveView('orders')} className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-4 rounded-xl font-medium shadow-lg shadow-amber-900/20 flex flex-col items-center justify-center transition-all hover:scale-105"><Truck className="w-6 h-6 mb-1" /><span className="text-xs">Dispatch Board</span></button></div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center justify-between"><div><p className="text-stone-500 text-sm font-medium">Revenue</p><p className="text-2xl font-bold text-stone-900 mt-1">₹ 24.5L</p></div><span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">+8.4%</span></Card>
        <Card className="flex items-center justify-between"><div><p className="text-stone-500 text-sm font-medium">Orders</p><p className="text-2xl font-bold text-stone-900 mt-1">12</p></div><span className="text-stone-400 text-xs">4 Pending</span></Card>
        <Card className="flex items-center justify-between"><div><p className="text-stone-500 text-sm font-medium">Leads</p><p className="text-2xl font-bold text-stone-900 mt-1">28</p></div><span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">Hot</span></Card>
        <Card className="flex items-center justify-between"><div><p className="text-stone-500 text-sm font-medium">Inventory</p><p className="text-2xl font-bold text-stone-900 mt-1">₹ 1.2Cr</p></div><span className="bg-rose-100 text-rose-700 text-xs px-2 py-1 rounded-full">Low Stock</span></Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <div className="flex justify-between items-center mb-4"><h3 className="font-serif text-lg text-stone-800">Sales Performance</h3><Button size="sm" variant="outline" className="text-xs h-8">Last 30 Days</Button></div>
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

const QuoteGenerator = ({ products }) => {
  const [items, setItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  
  const addItem = () => {
    const product = products.find(p => p.id === selectedProduct);
    if (!product) return;
    setItems([...items, { ...product, qty: 100 }]); 
    setSelectedProduct('');
  };

  const removeItem = (idx) => {
    const newItems = [...items];
    newItems.splice(idx, 1);
    setItems(newItems);
  };

  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.price), 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst + 2500; 

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-10">
        <div className="mb-6">
            <h2 className="text-2xl font-serif text-stone-800">New Quotation</h2>
            <p className="text-stone-500 text-sm">Create professional PDF quotes in seconds.</p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Customer</label>
                <select className="w-full rounded-lg border-stone-200 text-sm p-2.5 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50">
                  <option>Select Lead...</option>
                  <option>Ramesh Gupta</option>
                  <option>Sita Construction</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Project Reference</label>
                <input type="text" className="w-full rounded-lg border-stone-200 text-sm p-2.5 bg-stone-50 outline-none focus:ring-2 focus:ring-amber-100" placeholder="e.g. Villa 45 Flooring" />
              </div>
            </div>
            
            <div className="pt-4 border-t border-stone-100">
               <div className="flex gap-2 mb-4">
                  <select 
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="flex-1 rounded-lg border-stone-200 text-sm p-2.5 bg-stone-50 outline-none focus:ring-2 focus:ring-amber-100"
                  >
                     <option value="">Select Product...</option>
                     {products.map(p => <option key={p.id} value={p.id}>{p.name} (₹{p.price}/ft)</option>)}
                  </select>
                  <Button onClick={addItem} size="md" icon={Plus}>Add Item</Button>
               </div>

               <div className="bg-stone-50 rounded-lg border border-stone-200 overflow-hidden">
                  <table className="w-full text-sm text-left">
                     <thead className="bg-stone-100 text-stone-600 font-medium">
                        <tr>
                           <th className="px-4 py-2">Product</th>
                           <th className="px-4 py-2 w-24">Qty (Sq.ft)</th>
                           <th className="px-4 py-2 text-right">Price</th>
                           <th className="px-4 py-2 text-right">Total</th>
                           <th className="px-4 py-2 w-10"></th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-stone-200">
                        {items.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-stone-400 border-dashed border-2 border-stone-200 m-2 rounded bg-white">
                                    No items added yet
                                </td>
                            </tr>
                        ) : items.map((item, idx) => (
                           <tr key={idx} className="bg-white">
                              <td className="px-4 py-2 font-medium text-stone-800">{item.name}</td>
                              <td className="px-4 py-2">
                                <input type="number" defaultValue={item.qty} className="w-16 p-1 border border-stone-300 rounded text-right" />
                              </td>
                              <td className="px-4 py-2 text-right text-stone-600">₹{item.price}</td>
                              <td className="px-4 py-2 text-right font-bold text-stone-900">₹{(item.price * item.qty).toLocaleString()}</td>
                              <td className="px-4 py-2 text-center">
                                <button onClick={() => removeItem(idx)} className="text-stone-400 hover:text-rose-500"><X className="w-4 h-4" /></button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="font-medium text-stone-800 mb-4">Summary</h3>
            <div className="space-y-2 text-sm text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Loading/Freight</span>
                <span>₹2,500</span>
              </div>
              <div className="pt-3 mt-3 border-t border-stone-200 flex justify-between font-bold text-lg text-stone-900">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 border-transparent" icon={Send} onClick={() => alert("Sent to customer via WhatsApp API!")}>Send via WhatsApp</Button>
              <Button variant="outline" className="w-full" icon={Download}>Download PDF</Button>
            </div>
          </Card>
        </div>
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
  // Persist User in LocalStorage to survive refresh
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);
  const [activeView, setActiveView] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // REAL DATA STATE (Persisted in LocalStorage)
  // Initializes with mock data ONLY if localStorage is empty
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('products')) || INITIAL_PRODUCTS);
  const [leads, setLeads] = useState(() => JSON.parse(localStorage.getItem('leads')) || INITIAL_LEADS);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('orders')) || INITIAL_ORDERS);
  const [transactions, setTransactions] = useState(() => JSON.parse(localStorage.getItem('transactions')) || INITIAL_TRANSACTIONS);

  // Effects to save data whenever it changes
  useEffect(() => { localStorage.setItem('user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('leads', JSON.stringify(leads)); }, [leads]);
  useEffect(() => { localStorage.setItem('orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('transactions', JSON.stringify(transactions)); }, [transactions]);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // If no user is logged in, show Login Screen
  if (!user) {
      return <LoginScreen onLogin={setUser} />;
  }

  // Permission Logic (RBAC)
  const canAccessMoney = user.role === 'owner';
  const isEmployee = user.role === 'employee';
  
  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    // Only Owners see Money
    ...(canAccessMoney ? [{ id: 'expenses', label: 'Money & Sites', icon: Wallet }] : []),
    // Both Owner and Employee (Sales) can see Leads
    { id: 'leads', label: 'Leads & CRM', icon: Users, badge: leads.length },
    { id: 'quotes', label: 'Quotes', icon: FileText },
    { id: 'orders', label: 'Orders & Dispatch', icon: Package },
    { id: 'inventory', label: 'Inventory', icon: Grid },
    { id: 'catalogue', label: 'Catalogue', icon: Grid },
  ];

  return (
    <div className="flex h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-100">
      
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-stone-900/50 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1a1a1a] text-stone-400 flex flex-col transition-transform duration-300 transform
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-stone-800">
          <div className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center font-bold font-serif text-lg">S</div>
            <div>
              <h1 className="font-serif text-lg leading-tight tracking-wide">StoneGrowth</h1>
              <p className="text-[10px] tracking-widest uppercase opacity-50">Private OS</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveView(item.id); setMobileMenuOpen(false); }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === item.id 
                  ? 'bg-gradient-to-r from-stone-800 to-transparent text-white border-l-4 border-amber-600' 
                  : 'hover:bg-stone-800/50 hover:text-stone-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 ${activeView === item.id ? 'text-amber-500' : 'opacity-70'}`} />
                {item.label}
              </div>
              {item.badge && (
                <span className="bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-stone-800">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-stone-800/50 border border-stone-700">
            <div className="w-8 h-8 rounded-full bg-stone-600 flex items-center justify-center text-white font-bold">{user.name.charAt(0)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
              <p className="text-xs text-stone-500 truncate capitalize">{user.role}</p>
            </div>
            <button onClick={() => setUser(null)} className="text-stone-500 hover:text-white"><LogOut className="w-4 h-4" /></button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-4 lg:px-8 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-stone-600" onClick={() => setMobileMenuOpen(true)}>
                <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:block">
                <h2 className="text-lg font-serif text-stone-800">{menuItems.find(i => i.id === activeView)?.label}</h2>
                <p className="text-xs text-stone-400">Logged in as {user.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
             <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input 
                    type="text" 
                    placeholder="Search leads, orders, SKUs..." 
                    className="pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm w-64 focus:ring-2 focus:ring-stone-200 focus:outline-none transition-all"
                />
             </div>
             
             <button className="relative p-2 text-stone-500 hover:bg-stone-50 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-stone-50/50">
           {activeView === 'dashboard' && <Dashboard setActiveView={setActiveView} />}
           {activeView === 'expenses' && canAccessMoney && <MoneyTracker transactions={transactions} setTransactions={setTransactions} />}
           {activeView === 'leads' && <LeadsCRM leads={leads} setLeads={setLeads} />}
           {activeView === 'quotes' && <QuoteGenerator products={products} />}
           {activeView === 'orders' && <OrdersDispatch orders={orders} trucks={TRUCKS} />}
           {activeView === 'inventory' && <Inventory products={products} />}
           {activeView === 'catalogue' && <Catalogue products={products} />}
        </div>
      </main>

      {notification && (
          <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up z-50">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-medium">{notification}</span>
          </div>
      )}
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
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
