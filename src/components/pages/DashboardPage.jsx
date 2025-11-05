import React from 'react';
import { LogOut, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

const DashboardPage = ({ userEmail, onLogout }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 8H20L16 12L17 18L12 15L7 18L8 12L4 8H9L12 2Z" fill="#7C3AED" stroke="#7C3AED" strokeWidth="0.5"/>
              <path d="M12 5V15M9 10H15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div>
              <h1 className="font-semibold text-slate-900">StackGuard</h1>
              <p className="text-xs text-slate-600">Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{userEmail}</p>
              <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span> Verified
              </p>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              className="w-auto px-4"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid gap-6">
          {/* Welcome Card */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Dashboard Page
                </h2>
                <p className="text-slate-700">
                  Hello user, you have successfully authenticated and verified your
                  configuration key. You now have access to the dashboard with full
                  permissions.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Security Status
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">Your account is secure</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-200">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600 font-medium">
                  All systems operational
                </span>
              </div>
            </Card>

            <Card>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Configuration
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">Your key is verified</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15 8H20L16 12L17 18L12 15L7 18L8 12L4 8H9L12 2Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5"/>
                  </svg>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-200">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600 font-medium">
                  Key validated
                </span>
              </div>
            </Card>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card>
              <h4 className="font-semibold text-slate-900 mb-2">🔐 Secure</h4>
              <p className="text-sm text-slate-600">
                End-to-end encryption for all configurations
              </p>
            </Card>
            <Card>
              <h4 className="font-semibold text-slate-900 mb-2">⚡ Fast</h4>
              <p className="text-sm text-slate-600">
                Lightning-fast key verification and validation
              </p>
            </Card>
            <Card>
              <h4 className="font-semibold text-slate-900 mb-2">✅ Reliable</h4>
              <p className="text-sm text-slate-600">
                99.9% uptime guarantee for all users
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;