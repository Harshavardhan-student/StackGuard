import React, { useState } from 'react';
import { LogOut, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import Alert from '../ui/Alert';

const ConfigPage = ({ onConfigSubmit, onLogout }) => {
  const [configKey, setConfigKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (configKey.length < 100 || configKey.length > 1000) {
      setError('Key must be between 100-1000 characters');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      onConfigSubmit(configKey);
      setConfigKey('');
      setError('');
      setLoading(false);
    }, 800);
  };

  const characterPercentage = Math.min((configKey.length / 1000) * 100, 100);

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-slate-200 to-slate-300 items-center justify-center p-8">
        <div className="text-center">
          <svg className="w-24 h-24 mx-auto mb-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8H20L16 12L17 18L12 15L7 18L8 12L4 8H9L12 2Z" fill="#7C3AED" stroke="#7C3AED" strokeWidth="0.5"/>
            <path d="M12 5V15M9 10H15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <h2 className="text-2xl font-semibold text-slate-700">StackGuard</h2>
          <p className="text-slate-600 mt-2">Secure your workflow</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-8 relative">
        <button
          onClick={onLogout}
          className="absolute top-6 right-6 flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-all"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>

        <div className="w-full max-w-sm">
          {/* Logo for Mobile */}
          <div className="flex items-center gap-3 mb-6 lg:hidden">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 8H20L16 12L17 18L12 15L7 18L8 12L4 8H9L12 2Z" fill="#7C3AED" stroke="#7C3AED" strokeWidth="0.5"/>
              <path d="M12 5V15M9 10H15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="font-semibold text-slate-900">StackGuard</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Verify your public key
            </h1>
            <p className="text-slate-600">
              Enter your configuration key to proceed to dashboard
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Configuration Key
              </label>
              <textarea
                value={configKey}
                onChange={(e) => setConfigKey(e.target.value)}
                disabled={loading}
                className={`w-full bg-slate-50 border rounded-lg px-4 py-3 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all resize-none h-32 font-mono text-sm disabled:opacity-50 ${
                  error
                    ? 'border-red-300 focus:ring-red-200'
                    : 'border-slate-200 focus:ring-purple-200'
                }`}
                placeholder="Paste your configuration key here (100-1000 characters)"
              />

              {/* Progress Bar */}
              <div className="mt-3 space-y-2">
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      configKey.length < 100
                        ? 'bg-yellow-500'
                        : configKey.length <= 1000
                        ? 'bg-green-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${characterPercentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span
                    className={`text-xs font-medium ${
                      configKey.length < 100
                        ? 'text-yellow-600'
                        : configKey.length <= 1000
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {configKey.length} / 1000 characters
                  </span>
                  {configKey.length >= 100 && configKey.length <= 1000 && (
                    <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Valid
                    </span>
                  )}
                </div>
              </div>
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <Button
              onClick={handleSubmit}
              variant="secondary"
              loading={loading}
              disabled={configKey.length < 100 || configKey.length > 1000}
              className="mt-6"
            >
              Verify Key
            </Button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            Don't forget your configuration key - you'll need it to access the dashboard
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConfigPage;