import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Lock, MapPin, ShoppingCart, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICE_LOCATIONS, useLocationContext } from '../../context/LocationContext';

export default function GlobalModals() {
  const {
    selectedLocation,
    setSelectedLocation,
    isLocationModalOpen,
    setIsLocationModalOpen,
    isLoginModalOpen,
    setIsLoginModalOpen,
    cartItems,
    removeFromCart,
    isCartOpen,
    setIsCartOpen,
  } = useLocationContext();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  const handlePortalSubmit = (e) => {
    e.preventDefault();
    setLoginMessage('Demo Client Portal: Passwordless sign-in link sent if account exists.');
  };

  return (
    <>
      {/* Location Selector Modal */}
      <AnimatePresence>
        {isLocationModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLocationModalOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#1A3A6E]" />
                  <h3 className="text-lg font-bold text-[#1A3A6E]">Select Service Location</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Choose your nearest regional dispatch hub for local pricing and 24/7 availability.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_LOCATIONS.map((loc) => {
                  const active = loc.id === selectedLocation.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(loc);
                        setIsLocationModalOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        active
                          ? 'border-[#1A3A6E] bg-[#1A3A6E]/5 ring-1 ring-[#1A3A6E]'
                          : 'border-slate-200 hover:border-[#1A3A6E]/40'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-[#1A3A6E] text-sm">{loc.city}</p>
                        <p className="text-xs text-slate-500">{loc.region} · {loc.phone}</p>
                      </div>
                      {active && <Check className="h-4 w-4 text-[#1A3A6E]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Client Login Portal Modal */}
      <AnimatePresence>
        {isLoginModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsLoginModalOpen(false);
                setLoginMessage('');
              }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-[#1A3A6E]" />
                  <h3 className="text-lg font-bold text-[#1A3A6E]">Client &amp; Franchise Portal</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsLoginModalOpen(false);
                    setLoginMessage('');
                  }}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handlePortalSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Account Email
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A3A6E] focus:ring-2 focus:ring-[#1A3A6E]/20"
                  />
                </div>
                {loginMessage && (
                  <p className="rounded-lg bg-blue-50 p-3 text-xs font-medium text-[#1A3A6E]">
                    {loginMessage}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#1A3A6E] py-2.5 text-sm font-bold text-white hover:bg-[#102549] transition cursor-pointer"
                >
                  Access Portal
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Estimate Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 text-[#1A3A6E]" />
                  <h3 className="text-lg font-bold text-[#1A3A6E]">Saved Estimate Cart</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {cartItems.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-10">
                    Your estimate cart is empty. Add any service package to bundle your quote.
                  </p>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
                    >
                      <div>
                        <p className="font-semibold text-[#1A3A6E] text-sm">{item.title}</p>
                        <p className="text-xs text-slate-500">
                          Starting at {item.price} · {item.frequency}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="text-slate-400 hover:text-red-600 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="border-t border-slate-200 p-5 bg-slate-50">
                <Link
                  to="/contact"
                  onClick={() => setIsCartOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg bg-[#F2D61D] py-3 text-sm font-extrabold uppercase tracking-wide text-[#1A3A6E] hover:bg-[#e5c70e] transition"
                >
                  Finalize Bundle Quote
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
