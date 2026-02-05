import { useState, useEffect } from 'react';
import {
    Leaf,
    Users,
    Activity,
    Truck,
    Building2,
    Recycle,
    Trash2,
    Calendar,
    Bell,
    Award,
    Shield,
    MapPin,
    AlertTriangle,
    BarChart3,
    Settings,
    Clock,
    CheckCircle2,
    Package,
    Sparkles,
    ChevronRight,
    Smartphone,
    LogIn,
    LogOut,
    User,
    Mail,
    Lock,
    X,
    Loader2
} from 'lucide-react';
import { auth, stats, schedules, violations, safetyChecks, users } from './api';

// ============================================
// Login Modal Component
// ============================================
function LoginModal({ onClose, onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('citizen');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            let result;
            if (isLogin) {
                result = await auth.login(email, password);
            } else {
                result = await auth.register(name, email, password, role);
            }

            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));
            onLogin(result.user);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                <div className="gradient-header p-6 text-white">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <p className="text-white/80 text-sm mt-1">
                        {isLogin ? 'Sign in to access your dashboard' : 'Join the waste management community'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="John Doe"
                                    required={!isLogin}
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="citizen">Citizen</option>
                                <option value="worker">Worker</option>
                                <option value="champion">Green Champion</option>
                            </select>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <LogIn className="w-5 h-5" />
                                {isLogin ? 'Sign In' : 'Create Account'}
                            </>
                        )}
                    </button>

                    <p className="text-center text-sm text-gray-500">
                        {isLogin ? "Don't have an account? " : 'Already have an account? '}
                        <button
                            type="button"
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-blue-600 font-medium hover:underline"
                        >
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </p>

                    {isLogin && (
                        <div className="pt-4 border-t border-gray-100">
                            <p className="text-xs text-gray-400 text-center mb-2">Demo Accounts:</p>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <button
                                    type="button"
                                    onClick={() => { setEmail('citizen@example.com'); setPassword('password123'); }}
                                    className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                                >
                                    👤 Citizen
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setEmail('worker@example.com'); setPassword('password123'); }}
                                    className="p-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100"
                                >
                                    🛠️ Worker
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setEmail('champion@example.com'); setPassword('password123'); }}
                                    className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                                >
                                    🌟 Champion
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setEmail('admin@example.com'); setPassword('password123'); }}
                                    className="p-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100"
                                >
                                    ⚙️ Admin
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}

// ============================================
// Header Component
// ============================================
function Header({ user, onLoginClick, onLogout }) {
    return (
        <header className="gradient-header text-white py-8 px-6 md:px-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                        <Recycle className="w-10 h-10" />
                    </div>
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                            Complete Waste Management System
                        </h1>
                        <p className="text-white/80 text-sm md:text-base mt-1 flex items-center gap-2">
                            <Smartphone className="w-4 h-4" />
                            Digital Platform + Mobile App Ecosystem
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-sm font-medium">All Systems Active</span>
                    </div>

                    {user ? (
                        <button
                            onClick={onLogout}
                            className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="text-sm font-medium hidden sm:inline">Logout</span>
                        </button>
                    ) : (
                        <button
                            onClick={onLoginClick}
                            className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-purple-600 font-medium hover:bg-white/90 transition-colors"
                        >
                            <LogIn className="w-4 h-4" />
                            <span className="text-sm">Login</span>
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
}

// ============================================
// Stats Dashboard Component
// ============================================
function StatsDashboard({ dashboardStats }) {
    const statsData = [
        { icon: Users, label: 'Active Citizens', value: dashboardStats.activeCitizens?.toLocaleString() || '15,851', color: 'text-blue-600', bg: 'bg-blue-100' },
        { icon: Recycle, label: 'Segregation Rate', value: `${dashboardStats.segregationRate || 89}%`, color: 'text-green-600', bg: 'bg-green-100' },
        { icon: Truck, label: 'Active Workers', value: dashboardStats.activeWorkers?.toString() || '234', color: 'text-orange-600', bg: 'bg-orange-100' },
        { icon: Building2, label: 'Processing Facilities', value: dashboardStats.processingFacilities?.toString() || '12', color: 'text-purple-600', bg: 'bg-purple-100' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 -mt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statsData.map((stat, index) => (
                    <div key={index} className="stat-card card-hover">
                        <div className="flex items-center gap-3 mb-3">
                            <div className={`p-2 rounded-xl ${stat.bg}`}>
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                            </div>
                        </div>
                        <p className="text-2xl md:text-3xl font-bold text-gray-800">{stat.value}</p>
                        <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ============================================
// Navigation Component
// ============================================
function Navigation({ activeTab, setActiveTab, userRole }) {
    const allTabs = [
        { id: 'citizen', label: 'Citizen Facilities', icon: Users, roles: ['citizen', 'champion', 'admin'] },
        { id: 'worker', label: 'Worker Support', icon: Truck, roles: ['worker', 'admin'] },
        { id: 'monitoring', label: 'Real-time Monitoring', icon: Activity, roles: ['champion', 'admin'] },
        { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3, roles: ['admin'] },
        { id: 'admin', label: 'Admin Panel', icon: Settings, roles: ['admin'] },
    ];

    // Filter tabs based on user role (show all for demo if not logged in)
    const tabs = userRole
        ? allTabs.filter(tab => tab.roles.includes(userRole))
        : allTabs;

    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/50">
                <div className="flex flex-wrap gap-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`nav-tab flex items-center gap-2 ${activeTab === tab.id ? 'nav-tab-active' : 'nav-tab-inactive'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ============================================
// Citizen Facilities View
// ============================================
function CitizenView({ user, userSchedules, onRefresh }) {
    const nextPickup = userSchedules?.[0];

    const formatPickupDate = (dateStr) => {
        if (!dateStr) return 'Tomorrow, 8:00 AM';
        const date = new Date(dateStr);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === tomorrow.toDateString()) {
            return `Tomorrow, ${nextPickup?.pickup_time || '8:00 AM'}`;
        }
        return `${date.toLocaleDateString('en-US', { weekday: 'short' })}, ${nextPickup?.pickup_time || '8:00 AM'}`;
    };

    const getWasteTypeIcon = (type) => {
        switch (type) {
            case 'organic': return { icon: Leaf, color: 'bg-green-500', label: 'Organic Waste' };
            case 'recyclable': return { icon: Recycle, color: 'bg-blue-500', label: 'Recyclables' };
            default: return { icon: Trash2, color: 'bg-gray-500', label: 'Non-Recyclables' };
        }
    };

    return (
        <div className="space-y-8">
            {/* Smart Segregation Guide */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="feature-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl shadow-lg">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
                            AI-Powered
                        </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Smart Segregation Guide</h3>
                    <p className="text-gray-500 text-sm mb-6">
                        AI-powered waste identification and sorting guidance.
                    </p>

                    {/* Waste Type Indicators */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-100 cursor-pointer hover:bg-green-100 transition-colors">
                            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                                <Leaf className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-800">Organic Waste</p>
                                <p className="text-xs text-gray-500">Green Bin</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">
                            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                                <Recycle className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-800">Recyclables</p>
                                <p className="text-xs text-gray-500">Blue Bin</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                            <div className="w-10 h-10 bg-gray-500 rounded-lg flex items-center justify-center">
                                <Trash2 className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-800">Non-Recyclables</p>
                                <p className="text-xs text-gray-500">Black Bin</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                        </div>
                    </div>
                </div>

                {/* Collection Schedule */}
                <div className="feature-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl shadow-lg">
                            <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                            Personalized
                        </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Collection Schedule</h3>
                    <p className="text-gray-500 text-sm mb-6">
                        Personalized pickup schedules and reminders.
                    </p>

                    {/* Next Pickup */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100 mb-4">
                        <div className="flex items-center gap-2 text-green-600 mb-2">
                            <Clock className="w-4 h-4" />
                            <span className="text-xs font-medium uppercase tracking-wider">Next Pickup</span>
                        </div>
                        <p className="text-xl font-bold text-gray-800">{formatPickupDate(nextPickup?.pickup_date)}</p>
                        <div className="flex items-center gap-2 mt-2">
                            {(() => {
                                const wt = getWasteTypeIcon(nextPickup?.waste_type || 'organic');
                                return (
                                    <>
                                        <div className={`w-6 h-6 ${wt.color} rounded flex items-center justify-center`}>
                                            <wt.icon className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-sm text-gray-600">{wt.label}</span>
                                    </>
                                );
                            })()}
                        </div>
                    </div>

                    {/* Upcoming Schedule */}
                    <div className="space-y-2">
                        {(userSchedules?.slice(1, 3) || [
                            { waste_type: 'recyclable', pickup_time: '8:00 AM' },
                            { waste_type: 'non_recyclable', pickup_time: '8:00 AM' }
                        ]).map((schedule, i) => {
                            const wt = getWasteTypeIcon(schedule.waste_type);
                            return (
                                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 ${wt.color} rounded flex items-center justify-center`}>
                                            <wt.icon className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-sm text-gray-600">{wt.label}</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-800">
                                        {schedule.pickup_date
                                            ? new Date(schedule.pickup_date).toLocaleDateString('en-US', { weekday: 'short' })
                                            : i === 0 ? 'Wed' : 'Fri'}, {schedule.pickup_time}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Additional Citizen Features */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Training & Kits */}
                <div className="feature-card">
                    <div className="p-3 bg-gradient-to-br from-purple-400 to-violet-500 rounded-xl shadow-lg w-fit mb-4">
                        <Package className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Training & Kits</h4>
                    <p className="text-gray-500 text-sm mb-4">Access segregation training modules and request starter kits.</p>
                    <button className="w-full py-2 bg-purple-50 text-purple-600 rounded-lg font-medium hover:bg-purple-100 transition-colors">
                        Learn More
                    </button>
                </div>

                {/* Dashboard & Points */}
                <div className="feature-card">
                    <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-lg w-fit mb-4">
                        <Award className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Rewards Dashboard</h4>
                    <p className="text-gray-500 text-sm mb-4">Track your eco-points and redeem exciting rewards.</p>
                    <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                        <span className="text-sm text-gray-600">Your Points</span>
                        <span className="text-xl font-bold text-amber-600">{user?.points?.toLocaleString() || '1,250'}</span>
                    </div>
                </div>

                {/* Notifications */}
                <div className="feature-card">
                    <div className="p-3 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-xl shadow-lg w-fit mb-4">
                        <Bell className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Smart Reminders</h4>
                    <p className="text-gray-500 text-sm mb-4">Get timely notifications for pickups and community events.</p>
                    <div className="flex items-center gap-2 text-teal-600">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Notifications Enabled</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// Worker Support View
// ============================================
function WorkerView({ safetyStatus, onSubmitSafetyCheck }) {
    const [checkState, setCheckState] = useState({
        gloves: safetyStatus?.gloves || false,
        vest: safetyStatus?.vest || false,
        boots: safetyStatus?.boots || false,
        mask: safetyStatus?.mask || false
    });

    const items = [
        { key: 'gloves', label: 'Gloves' },
        { key: 'vest', label: 'Safety Vest' },
        { key: 'boots', label: 'Boots' },
        { key: 'mask', label: 'Mask' }
    ];

    const allChecked = Object.values(checkState).every(v => v);

    const handleToggle = (key) => {
        setCheckState(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSubmit = async () => {
        if (onSubmitSafetyCheck) {
            await onSubmitSafetyCheck(checkState);
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                {/* Safety Gear Check */}
                <div className="feature-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-gradient-to-br from-red-400 to-rose-500 rounded-xl shadow-lg">
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <span className={`text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1 ${allChecked ? 'text-green-600 bg-green-100' : 'text-orange-600 bg-orange-100'
                            }`}>
                            {allChecked ? (
                                <><CheckCircle2 className="w-3 h-3" /> Compliant</>
                            ) : (
                                'Incomplete'
                            )}
                        </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Safety Gear Check</h3>
                    <p className="text-gray-500 text-sm mb-6">Daily safety equipment verification and compliance.</p>

                    <div className="space-y-3">
                        {items.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => handleToggle(item.key)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${checkState[item.key]
                                        ? 'bg-green-50 border-green-100'
                                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                                    }`}
                            >
                                <span className="text-sm text-gray-700">{item.label}</span>
                                <CheckCircle2 className={`w-5 h-5 ${checkState[item.key] ? 'text-green-500' : 'text-gray-300'
                                    }`} />
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="w-full mt-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
                    >
                        Submit Safety Check
                    </button>
                </div>

                {/* Vehicle Tracking */}
                <div className="feature-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl shadow-lg">
                            <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                            Live Tracking
                        </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Vehicle Tracking</h3>
                    <p className="text-gray-500 text-sm mb-6">Real-time GPS tracking and route optimization.</p>

                    <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl p-4 h-40 flex items-center justify-center border border-gray-200">
                        <div className="text-center">
                            <MapPin className="w-10 h-10 text-blue-500 mx-auto mb-2 animate-bounce" />
                            <p className="text-sm text-gray-500">Map View Available</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// Green Champions View
// ============================================
function MonitoringView({ violationsList }) {
    const formatTimeAgo = (dateStr) => {
        if (!dateStr) return 'Just now';
        const date = new Date(dateStr);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} mins ago`;
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        return date.toLocaleDateString();
    };

    const alerts = violationsList?.length > 0 ? violationsList : [
        { area: 'Sector 12', type: 'Mixed Waste', created_at: new Date(Date.now() - 2 * 60000).toISOString(), severity: 'high' },
        { area: 'Block C', type: 'Improper Disposal', created_at: new Date(Date.now() - 15 * 60000).toISOString(), severity: 'medium' },
        { area: 'Green Park', type: 'Littering', created_at: new Date(Date.now() - 60 * 60000).toISOString(), severity: 'low' },
    ];

    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                {/* Violation Alerts */}
                <div className="feature-card md:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl shadow-lg">
                            <AlertTriangle className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs font-medium text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                            Green Champions Access
                        </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Violation Alerts</h3>
                    <p className="text-gray-500 text-sm mb-6">Real-time monitoring of segregation violations and community reports.</p>

                    <div className be="grid md:grid-cols-3 gap-4">
                        {alerts.slice(0, 6).map((alert, i) => (
                            <div key={i} className={`p-4 rounded-xl border ${alert.severity === 'high' ? 'bg-red-50 border-red-200' :
                                    alert.severity === 'medium' ? 'bg-orange-50 border-orange-200' :
                                        'bg-yellow-50 border-yellow-200'
                                }`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <AlertTriangle className={`w-4 h-4 ${alert.severity === 'high' ? 'text-red-500' :
                                            alert.severity === 'medium' ? 'text-orange-500' :
                                                'text-yellow-500'
                                        }`} />
                                    <span className="text-sm font-medium text-gray-800">{alert.area}</span>
                                </div>
                                <p className="text-sm text-gray-600">{alert.type}</p>
                                <p className="text-xs text-gray-400 mt-2">{formatTimeAgo(alert.created_at)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// Analytics View
// ============================================
function AnalyticsView({ detailedStats }) {
    return (
        <div className="feature-card">
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl shadow-lg">
                    <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-gray-800">Analytics & Reports</h3>
                    <p className="text-gray-500 text-sm">Comprehensive system analytics</p>
                </div>
            </div>

            {detailedStats ? (
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="font-medium text-gray-800 mb-3">Users by Role</h4>
                        {detailedStats.usersByRole?.map((item, i) => (
                            <div key={i} className="flex justify-between py-1">
                                <span className="text-gray-600 capitalize">{item.role}</span>
                                <span className="font-medium">{item.count}</span>
                            </div>
                        ))}
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="font-medium text-gray-800 mb-3">Violations by Status</h4>
                        {detailedStats.violationsByStatus?.map((item, i) => (
                            <div key={i} className="flex justify-between py-1">
                                <span className="text-gray-600 capitalize">{item.status}</span>
                                <span className="font-medium">{item.count}</span>
                            </div>
                        ))}
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="font-medium text-gray-800 mb-3">Schedules by Type</h4>
                        {detailedStats.schedulesByType?.map((item, i) => (
                            <div key={i} className="flex justify-between py-1">
                                <span className="text-gray-600 capitalize">{item.waste_type?.replace('_', ' ')}</span>
                                <span className="font-medium">{item.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center py-8">
                    <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Loading analytics data...</p>
                </div>
            )}
        </div>
    );
}

// ============================================
// Admin View
// ============================================
function AdminView() {
    return (
        <div className="feature-card text-center py-12">
            <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Admin Panel</h3>
            <p className="text-gray-500">System administration tools available for authorized users.</p>
        </div>
    );
}

// ============================================
// Main App Component
// ============================================
export default function App() {
    const [activeTab, setActiveTab] = useState('citizen');
    const [showLogin, setShowLogin] = useState(false);
    const [user, setUser] = useState(null);
    const [dashboardStats, setDashboardStats] = useState({});
    const [userSchedules, setUserSchedules] = useState([]);
    const [violationsList, setViolationsList] = useState([]);
    const [safetyStatus, setSafetyStatus] = useState(null);
    const [detailedStats, setDetailedStats] = useState(null);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    // Fetch data when user changes
    useEffect(() => {
        fetchStats();
        if (user) {
            fetchUserData();
        }
    }, [user]);

    const fetchStats = async () => {
        try {
            const data = await stats.getDashboard();
            setDashboardStats(data);
        } catch (err) {
            console.log('Using default stats');
        }
    };

    const fetchUserData = async () => {
        try {
            // Fetch schedules for citizens
            if (user?.role === 'citizen' || user?.role === 'admin') {
                const schedulesData = await schedules.getAll();
                setUserSchedules(schedulesData);
            }

            // Fetch violations for champions/admins
            if (user?.role === 'champion' || user?.role === 'admin') {
                const violationsData = await violations.getAll();
                setViolationsList(violationsData);
            }

            // Fetch safety status for workers
            if (user?.role === 'worker' || user?.role === 'admin') {
                const safetyData = await safetyChecks.getToday();
                setSafetyStatus(safetyData.check || null);
            }

            // Fetch detailed stats for admins
            if (user?.role === 'admin') {
                const detailed = await stats.getDetailed();
                setDetailedStats(detailed);
            }
        } catch (err) {
            console.log('Error fetching user data:', err);
        }
    };

    const handleLogin = (userData) => {
        setUser(userData);
        // Set default tab based on role
        if (userData.role === 'worker') {
            setActiveTab('worker');
        } else if (userData.role === 'champion') {
            setActiveTab('monitoring');
        } else {
            setActiveTab('citizen');
        }
    };

    const handleLogout = () => {
        auth.logout();
        setUser(null);
        setUserSchedules([]);
        setViolationsList([]);
        setSafetyStatus(null);
        setDetailedStats(null);
        setActiveTab('citizen');
    };

    const handleSafetyCheck = async (checkData) => {
        try {
            await safetyChecks.submit(checkData);
            setSafetyStatus(checkData);
        } catch (err) {
            console.error('Safety check error:', err);
        }
    };

    const renderView = () => {
        switch (activeTab) {
            case 'citizen':
                return <CitizenView user={user} userSchedules={userSchedules} onRefresh={fetchUserData} />;
            case 'worker':
                return <WorkerView safetyStatus={safetyStatus} onSubmitSafetyCheck={handleSafetyCheck} />;
            case 'monitoring':
                return <MonitoringView violationsList={violationsList} />;
            case 'analytics':
                return <AnalyticsView detailedStats={detailedStats} />;
            case 'admin':
                return <AdminView />;
            default:
                return <CitizenView user={user} userSchedules={userSchedules} />;
        }
    };

    return (
        <div className="min-h-screen pb-12">
            <Header user={user} onLoginClick={() => setShowLogin(true)} onLogout={handleLogout} />
            <StatsDashboard dashboardStats={dashboardStats} />
            <Navigation activeTab={activeTab} setActiveTab={setActiveTab} userRole={user?.role} />

            <main className="max-w-7xl mx-auto px-6 md:px-12 mt-8">
                {/* Role Badge */}
                <div className="mb-6 flex items-center gap-2">
                    <span className="text-sm text-gray-500">
                        {user ? 'Logged in as:' : 'Viewing as:'}
                    </span>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${user?.role === 'citizen' || !user ? 'bg-blue-100 text-blue-600' :
                            user?.role === 'worker' ? 'bg-orange-100 text-orange-600' :
                                user?.role === 'champion' ? 'bg-green-100 text-green-600' :
                                    'bg-purple-100 text-purple-600'
                        }`}>
                        {user ? (
                            user.role === 'citizen' ? '👤 Citizen' :
                                user.role === 'worker' ? '🛠️ Worker' :
                                    user.role === 'champion' ? '🌟 Green Champion' :
                                        '⚙️ Admin'
                        ) : '👤 Guest'}
                    </span>
                    {user && (
                        <span className="text-sm text-gray-600 ml-2">
                            {user.name}
                        </span>
                    )}
                </div>

                {renderView()}
            </main>

            {showLogin && (
                <LoginModal onClose={() => setShowLogin(false)} onLogin={handleLogin} />
            )}
        </div>
    );
}
