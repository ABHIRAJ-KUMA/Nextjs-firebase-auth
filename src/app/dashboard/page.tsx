"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAuth, signOut, User, sendEmailVerification } from "firebase/auth";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    twoFactorAuth: false,
    darkMode: false,
    language: "english",
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
      } else {
        router.push("/");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleResendVerification = async () => {
    if (!user) return;
    
    try {
      await sendEmailVerification(user);
      alert("Verification email sent! Please check your inbox.");
    } catch (error) {
      console.error("Error sending verification email:", error);
      alert("Failed to send verification email. Please try again.");
    }
  };

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">Loading your dashboard...</p>
          <p className="text-gray-400 text-sm mt-2">Please wait a moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Enhanced Navigation Header */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">TI</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
                  Trust Inn
                </h1>
              </div>
              <div className="hidden md:flex space-x-6">
                <button className="text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium">
                  Documentation
                </button>
                <button className="text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium">
                  Support
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-3 bg-white/60 rounded-lg px-3 py-2 border border-gray-200/60">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {user?.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-700">{user?.email}</span>
                  <span className="text-xs text-green-600 font-medium">Pro Plan</span>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm shadow-lg shadow-red-500/25 hover:shadow-red-500/40"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          {/* Enhanced Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-2xl shadow-2xl p-8 text-white mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -translate-x-12 translate-y-12"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h2 className="text-3xl font-bold mb-3">
                  Welcome back Trust Inn! 👋
                </h2>
                <p className="text-blue-100 text-lg max-w-2xl">
                  Manage your Trust Inn account and services all in one place. Everything you need to grow your business.
                </p>
              </div>
              <div className="flex space-x-6">
                <div className="text-center bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <p className="text-sm text-blue-100 mb-1">Account Status</p>
                  <p className="text-xl font-semibold">
                    {user?.emailVerified ? "Verified ✅" : "Unverified ⚠️"}
                  </p>
                </div>
                <div className="text-center bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <p className="text-sm text-blue-100 mb-1">Current Plan</p>
                  <p className="text-xl font-semibold">Pro</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Tab Navigation */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/60 p-2 mb-8">
            <nav className="flex space-x-1 overflow-x-auto">
              {[
                "overview", 
                "app-chain", 
                "pricing", 
                "affiliate", 
                "documentation", 
                "settings"
              ].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25"
                      : "text-gray-600 hover:text-blue-600 hover:bg-white/60"
                  }`}
                >
                  {tab.replace("-", " ")}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-8">
              {/* Overview Tab */}
              {activeTab === "overview" && (
                <>
                  {/* Enhanced Quick Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      { icon: "📊", label: "API Calls", value: "1.2K", change: "+12%", color: "blue" },
                      { icon: "👥", label: "Active Users", value: "856", change: "+5%", color: "green" },
                      { icon: "💰", label: "Revenue", value: formatCurrency(218184.66), change: "+8%", color: "purple" },
                      { icon: "🚀", label: "Projects", value: "12", change: "3 active", color: "orange" }
                    ].map((stat, index) => (
                      <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-center">
                          <div className={`p-3 ${
                            stat.color === 'blue' ? 'bg-blue-100' :
                            stat.color === 'green' ? 'bg-green-100' :
                            stat.color === 'purple' ? 'bg-purple-100' : 'bg-orange-100'
                          } rounded-2xl`}>
                            <span className="text-2xl">{stat.icon}</span>
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                            <p className={`text-xs font-medium ${
                              stat.color === 'blue' ? 'text-blue-600' :
                              stat.color === 'green' ? 'text-green-600' :
                              stat.color === 'purple' ? 'text-purple-600' : 'text-orange-600'
                            }`}>
                              {stat.change}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recent Activity & Projects */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden">
                      <div className="p-6 border-b border-gray-200/60">
                        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                          Recent Activity
                        </h3>
                      </div>
                      <div className="p-6">
                        <div className="space-y-4">
                          {[
                            { icon: "✅", title: "API Key Generated", time: "2 minutes ago", color: "blue" },
                            { icon: "👤", title: "New User Registered", time: "1 hour ago", color: "green" },
                            { icon: "🔧", title: "Settings Updated", time: "2 hours ago", color: "purple" }
                          ].map((activity, index) => (
                            <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors">
                              <div className="flex items-center">
                                <div className={`p-2 ${
                                  activity.color === 'blue' ? 'bg-blue-50' :
                                  activity.color === 'green' ? 'bg-green-50' : 'bg-purple-50'
                                } rounded-lg`}>
                                  <span className={`${
                                    activity.color === 'blue' ? 'text-blue-600' :
                                    activity.color === 'green' ? 'text-green-600' : 'text-purple-600'
                                  }`}>{activity.icon}</span>
                                </div>
                                <div className="ml-4">
                                  <p className="font-medium text-gray-900">{activity.title}</p>
                                  <p className="text-sm text-gray-500">{activity.time}</p>
                                </div>
                              </div>
                              <span className={`px-3 py-1 ${
                                activity.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                                activity.color === 'green' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                              } text-xs rounded-full font-medium`}>
                                Completed
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden">
                      <div className="p-6 border-b border-gray-200/60">
                        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                          <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                          Active Projects
                        </h3>
                      </div>
                      <div className="p-6">
                        <div className="space-y-4">
                          {[
                            { name: "E-Commerce App", status: "Production", active: true },
                            { name: "Admin Dashboard", status: "Development", active: false }
                          ].map((project, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border border-gray-200/60 rounded-xl hover:border-blue-300 transition-colors">
                              <div>
                                <h4 className="font-semibold text-gray-900">{project.name}</h4>
                                <p className="text-sm text-gray-500">{project.status}</p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                project.active 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-yellow-100 text-yellow-800"
                              }`}>
                                {project.active ? "Active" : "Testing"}
                              </span>
                            </div>
                          ))}
                          <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:text-blue-600 hover:border-blue-300 transition-all duration-200 flex items-center justify-center space-x-2">
                            <span className="text-lg">+</span>
                            <span>Create New Project</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* App Chain Tab */}
              {activeTab === "app-chain" && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden">
                  <div className="p-6 border-b border-gray-200/60">
                    <h3 className="text-2xl font-bold text-gray-900">Application Chain</h3>
                    <p className="text-gray-600 mt-2">Manage your connected applications and services</p>
                  </div>
                  <div className="p-6">
                    <div className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="border-2 border-gray-200/60 rounded-2xl p-6 hover:border-blue-300 transition-all duration-300 hover:-translate-y-1">
                          <div className="flex items-center mb-4">
                            <div className="p-3 bg-blue-100 rounded-2xl">
                              <span className="text-2xl text-blue-600">🔗</span>
                            </div>
                            <h4 className="ml-4 text-xl font-semibold text-gray-900">API Connections</h4>
                          </div>
                          <p className="text-gray-600 mb-6">Manage your API keys and endpoints with advanced security features</p>
                          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                            Manage APIs
                          </button>
                        </div>

                        <div className="border-2 border-gray-200/60 rounded-2xl p-6 hover:border-green-300 transition-all duration-300 hover:-translate-y-1">
                          <div className="flex items-center mb-4">
                            <div className="p-3 bg-green-100 rounded-2xl">
                              <span className="text-2xl text-green-600">⚡</span>
                            </div>
                            <h4 className="ml-4 text-xl font-semibold text-gray-900">Webhooks</h4>
                          </div>
                          <p className="text-gray-600 mb-6">Configure real-time notifications and event-driven workflows</p>
                          <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all">
                            Setup Webhooks
                          </button>
                        </div>
                      </div>

                      <div className="border-t border-gray-200/60 pt-8">
                        <h4 className="text-lg font-semibold text-gray-900 mb-6">Recent API Activity</h4>
                        <div className="space-y-4">
                          {[
                            { service: "Authentication API", status: "200 OK", time: "2 min ago", color: "green" },
                            { service: "Database Query", status: "201 Created", time: "5 min ago", color: "blue" },
                            { service: "File Upload", status: "200 OK", time: "10 min ago", color: "green" }
                          ].map((activity, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-gray-50 transition-colors">
                              <div className="flex items-center space-x-4">
                                <div className={`w-3 h-3 rounded-full ${
                                  activity.color === 'green' ? 'bg-green-500' : 'bg-blue-500'
                                }`}></div>
                                <div>
                                  <p className="font-medium text-gray-900">{activity.service}</p>
                                  <p className="text-sm text-gray-500">{activity.time}</p>
                                </div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                activity.color === 'green' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                              }`}>
                                {activity.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Pricing Tab */}
              {activeTab === "pricing" && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden">
                  <div className="p-6 border-b border-gray-200/60">
                    <h3 className="text-2xl font-bold text-gray-900">Pricing Plans</h3>
                    <p className="text-gray-600 mt-2">Choose the perfect plan for your business needs</p>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {/* Starter Plan */}
                      <div className="border-2 border-gray-200 rounded-2xl p-6 hover:border-blue-300 transition-all duration-300 hover:-translate-y-2">
                        <div className="text-center">
                          <h4 className="text-xl font-bold text-gray-900 mb-2">Starter</h4>
                          <p className="text-gray-600 text-sm mb-4">Perfect for small projects</p>
                          <div className="my-6">
                            <span className="text-4xl font-bold text-gray-900">{formatCurrency(2575)}</span>
                            <span className="text-gray-600 ml-2">/year</span>
                          </div>
                          <ul className="text-gray-600 space-y-3 mb-8">
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>10,000 API calls</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Basic Analytics</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Email Support</span>
                            </li>
                            <li className="flex items-center text-gray-400">
                              <span className="mr-2">✗</span>
                              <span>Advanced Features</span>
                            </li>
                          </ul>
                          <button className="w-full bg-gray-600 text-white py-3 rounded-xl font-medium hover:bg-gray-700 transition-colors">
                            Choose Starter
                          </button>
                        </div>
                      </div>

                      {/* Pro Plan - Highlighted */}
                      <div className="border-2 border-blue-500 rounded-2xl p-6 relative bg-gradient-to-b from-blue-50 to-white hover:-translate-y-2 transition-all duration-300">
                        <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-2 text-sm font-medium rounded-bl-2xl rounded-tr-2xl">
                          Most Popular
                        </div>
                        <div className="text-center">
                          <h4 className="text-xl font-bold text-gray-900 mb-2">Pro</h4>
                          <p className="text-gray-600 text-sm mb-4">For growing businesses</p>
                          <div className="my-6">
                            <span className="text-4xl font-bold text-gray-900">{formatCurrency(6620)}</span>
                            <span className="text-gray-600 ml-2">/month</span>
                          </div>
                          <ul className="text-gray-600 space-y-3 mb-8">
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>100,000 API calls</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Advanced Analytics</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Priority Support</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>All Features</span>
                            </li>
                          </ul>
                          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                            Current Plan
                          </button>
                        </div>
                      </div>

                      {/* Enterprise Plan */}
                      <div className="border-2 border-gray-200 rounded-2xl p-6 hover:border-purple-300 transition-all duration-300 hover:-translate-y-2">
                        <div className="text-center">
                          <h4 className="text-xl font-bold text-gray-900 mb-2">Enterprise</h4>
                          <p className="text-gray-600 text-sm mb-4">For large organizations</p>
                          <div className="my-6">
                            <span className="text-4xl font-bold text-gray-900">{formatCurrency(20200)}</span>
                            <span className="text-gray-600 ml-2">/month</span>
                          </div>
                          <ul className="text-gray-600 space-y-3 mb-8">
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Unlimited API calls</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Custom Analytics</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>24/7 Support</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Dedicated Server</span>
                            </li>
                          </ul>
                          <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all">
                            Choose Enterprise
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Affiliate Program Tab */}
              {activeTab === "affiliate" && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden">
                  <div className="p-6 border-b border-gray-200/60">
                    <h3 className="text-2xl font-bold text-gray-900">Affiliate Program</h3>
                    <p className="text-gray-600 mt-2">Earn commissions by referring new customers</p>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
                        <h4 className="text-lg font-semibold mb-2">Total Earnings</h4>
                        <p className="text-4xl font-bold mb-2">{formatCurrency(111933.83)}</p>
                        <p className="text-green-100">Lifetime commissions</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl p-6 text-white shadow-lg">
                        <h4 className="text-lg font-semibold mb-2">Referrals</h4>
                        <p className="text-4xl font-bold mb-2">24</p>
                        <p className="text-blue-100">Active referrals</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 text-lg">Your Affiliate Link</h4>
                        <div className="flex">
                          <input 
                            type="text" 
                            value="https://trustinn.com/ref/yourusername" 
                            readOnly 
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-l-2xl bg-gray-50 font-medium"
                          />
                          <button 
                            onClick={() => copyToClipboard("https://trustinn.com/ref/yourusername")}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-r-2xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                          >
                            {copied ? "Copied!" : "Copy"}
                          </button>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 text-lg">Commission Structure</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="text-center p-6 border-2 border-green-200 rounded-2xl bg-green-50">
                            <p className="text-3xl font-bold text-green-600 mb-2">20%</p>
                            <p className="text-sm text-gray-700 font-medium">First Payment</p>
                            <p className="text-xs text-gray-500 mt-1">For new customer acquisitions</p>
                          </div>
                          <div className="text-center p-6 border-2 border-blue-200 rounded-2xl bg-blue-50">
                            <p className="text-3xl font-bold text-blue-600 mb-2">10%</p>
                            <p className="text-sm text-gray-700 font-medium">Recurring</p>
                            <p className="text-xs text-gray-500 mt-1">Monthly subscription revenue</p>
                          </div>
                          <div className="text-center p-6 border-2 border-purple-200 rounded-2xl bg-purple-50">
                            <p className="text-3xl font-bold text-purple-600 mb-2">{formatCurrency(5000)}</p>
                            <p className="text-sm text-gray-700 font-medium">Bonus</p>
                            <p className="text-xs text-gray-500 mt-1">After 10 successful referrals</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Documentation Tab */}
              {activeTab === "documentation" && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden">
                  <div className="p-6 border-b border-gray-200/60">
                    <h3 className="text-2xl font-bold text-gray-900">Documentation</h3>
                    <p className="text-gray-600 mt-2">Learn how to use our platform effectively</p>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        { icon: "📚", title: "Getting Started", desc: "Learn the basics and setup your first project", color: "blue" },
                        { icon: "🔧", title: "API Reference", desc: "Complete API documentation and examples", color: "green" },
                        { icon: "🎯", title: "Best Practices", desc: "Optimize your implementation", color: "purple" },
                        { icon: "❓", title: "FAQ", desc: "Frequently asked questions", color: "orange" },
                        { icon: "🐛", title: "Troubleshooting", desc: "Common issues and solutions", color: "red" },
                        { icon: "🆕", title: "Changelog", desc: "Latest updates and features", color: "indigo" }
                      ].map((doc, index) => (
                        <div key={index} className="border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                          <div className={`text-3xl mb-4 group-hover:scale-110 transition-transform ${
                            doc.color === 'blue' ? 'text-blue-600' :
                            doc.color === 'green' ? 'text-green-600' :
                            doc.color === 'purple' ? 'text-purple-600' :
                            doc.color === 'orange' ? 'text-orange-600' :
                            doc.color === 'red' ? 'text-red-600' : 'text-indigo-600'
                          }`}>
                            {doc.icon}
                          </div>
                          <h4 className="font-semibold text-gray-900 text-lg mb-2">{doc.title}</h4>
                          <p className="text-gray-600 text-sm">{doc.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 overflow-hidden">
                  <div className="p-6 border-b border-gray-200/60">
                    <h3 className="text-2xl font-bold text-gray-900">Account Settings</h3>
                    <p className="text-gray-600 mt-2">Manage your account preferences and security</p>
                  </div>
                  <div className="p-6">
                    <div className="space-y-8">
                      {/* Profile Settings */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 text-lg">Profile Information</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email Address
                            </label>
                            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                              <p className="text-gray-900 font-medium">{user?.email}</p>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email Verification
                            </label>
                            <div className="flex items-center space-x-3">
                              <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                                user?.emailVerified 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-yellow-100 text-yellow-800"
                              }`}>
                                {user?.emailVerified ? "Verified" : "Not Verified"}
                              </span>
                              {!user?.emailVerified && (
                                <button
                                  onClick={handleResendVerification}
                                  className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline"
                                >
                                  Resend Verification
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Notification Settings */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 text-lg">Notification Preferences</h4>
                        <div className="space-y-4">
                          {[
                            { label: "Email Notifications", desc: "Receive updates via email", key: "emailNotifications" },
                            { label: "Push Notifications", desc: "Browser push notifications", key: "pushNotifications" }
                          ].map((notif, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-2xl hover:border-blue-300 transition-colors">
                              <div>
                                <p className="font-medium text-gray-900">{notif.label}</p>
                                <p className="text-sm text-gray-600 mt-1">{notif.desc}</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={settings[notif.key as keyof typeof settings] as boolean}
                                  onChange={(e) => handleSettingChange(notif.key, e.target.checked)}
                                  className="sr-only peer" 
                                />
                                <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Security Settings */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 text-lg">Security Settings</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-6 border-2 border-gray-200 rounded-2xl hover:border-blue-300 transition-colors">
                            <div>
                              <h4 className="font-medium text-gray-900">Two-Factor Authentication</h4>
                              <p className="text-sm text-gray-600 mt-1">
                                Add an extra layer of security to your account
                              </p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={settings.twoFactorAuth}
                                onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                                className="sr-only peer" 
                              />
                              <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>

                          <div className="flex items-center justify-between p-6 border-2 border-gray-200 rounded-2xl hover:border-blue-300 transition-colors">
                            <div>
                              <h4 className="font-medium text-gray-900">Change Password</h4>
                              <p className="text-sm text-gray-600 mt-1">
                                Update your account password for better security
                              </p>
                            </div>
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                              Change Password
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Save Settings Button */}
                      <div className="flex justify-end pt-6 border-t border-gray-200/60">
                        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                          Save Settings
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Enhanced Sidebar */}
            <div className="space-y-8">
              {/* User Info Card */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-6">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{user?.email}</h3>
                  <div className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                    Pro Plan
                  </div>
                  
                  <div className="space-y-3 pt-4 border-t border-gray-200/60">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Status</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user?.emailVerified 
                          ? "bg-green-100 text-green-800" 
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {user?.emailVerified ? 'Active' : 'Pending'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Member Since</span>
                      <span className="text-sm font-medium text-gray-900">
                        {user?.metadata.creationTime
                          ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                          : 'N/A'
                        }
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-6">
                <h4 className="font-semibold text-gray-900 mb-4 text-lg">Quick Actions</h4>
                <div className="space-y-3">
                  {[
                    { icon: "📊", label: "Analytics Dashboard" },
                    { icon: "🔑", label: "API Keys" },
                    { icon: "📖", label: "Documentation" },
                    { icon: "💬", label: "Support" }
                  ].map((action, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-xl transition-all duration-200 flex items-center space-x-3 hover:translate-x-1 group"
                    >
                      <span className="text-xl group-hover:scale-110 transition-transform">{action.icon}</span>
                      <span className="font-medium">{action.label}</span>
                    </button>
                  ))}
                  <button 
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-3 text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 flex items-center space-x-3 hover:translate-x-1 group"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform">🚪</span>
                    <span className="font-medium">Sign Out</span>
                  </button>
                </div>
              </div>

              {/* System Status */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-6">
                <h4 className="font-semibold text-gray-900 mb-4 text-lg">System Status</h4>
                <div className="space-y-4">
                  {[
                    { service: "API Services", status: "Operational" },
                    { service: "Database", status: "Normal" },
                    { service: "Authentication", status: "Stable" }
                  ].map((system, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{system.service}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-green-700">{system.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}