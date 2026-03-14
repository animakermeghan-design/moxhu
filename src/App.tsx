import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Package, Menu, X, Plus, Trash2, LogIn, LogOut, ChevronRight, Star, Clock, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Product, Order, OrderItem } from './types';

// Components
const Navbar = ({ cartCount, user, onLogin, onLogout }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-bold tracking-tighter text-black uppercase">Chronos</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Collection</Link>
            <Link to="/about" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Heritage</Link>
            {user?.email === "meghan.ctg@gmail.com" && (
              <Link to="/admin" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">Admin Panel</Link>
            )}
            <div className="flex items-center space-x-4 pl-4 border-l border-black/10">
              <Link to="/cart" className="relative p-2 text-black/60 hover:text-black transition-colors">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
              {user ? (
                <button onClick={onLogout} className="p-2 text-black/60 hover:text-black transition-colors">
                  <LogOut size={20} />
                </button>
              ) : (
                <button onClick={onLogin} className="p-2 text-black/60 hover:text-black transition-colors">
                  <User size={20} />
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative p-2 text-black/60">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-black/60">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-black">Collection</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-black">Heritage</Link>
              {user?.email === "meghan.ctg@gmail.com" && (
                <Link to="/admin" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-emerald-600">Admin Panel</Link>
              )}
              <div className="pt-4 border-t border-black/5">
                {user ? (
                  <button onClick={() => { onLogout(); setIsOpen(false); }} className="flex items-center space-x-2 text-black/60">
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                ) : (
                  <button onClick={() => { onLogin(); setIsOpen(false); }} className="flex items-center space-x-2 text-black/60">
                    <User size={20} />
                    <span>Login</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=1920" 
        alt="Luxury Watch" 
        className="w-full h-full object-cover opacity-40"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60" />
    </div>
    
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-block text-xs font-bold tracking-[0.3em] text-white/60 uppercase mb-6"
      >
        Excellence in Timekeeping
      </motion.span>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-5xl md:text-8xl font-serif text-white leading-tight mb-8"
      >
        Timeless Elegance <br /> <span className="italic font-light">Redefined.</span>
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Link to="/" className="px-8 py-4 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-white/90 transition-all rounded-full">
          Explore Collection
        </Link>
        <Link to="/about" className="px-8 py-4 border border-white/20 text-white text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all rounded-full">
          Our Story
        </Link>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/40"
    >
      <span className="text-[10px] uppercase tracking-widest mb-2">Scroll</span>
      <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
    </motion.div>
  </section>
);

const Features = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-black/5 rounded-full flex items-center justify-center mb-6">
            <ShieldCheck className="text-black" size={28} />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3">Authenticity Guaranteed</h3>
          <p className="text-black/60 text-sm leading-relaxed">Every timepiece in our collection is rigorously inspected and certified for authenticity.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-black/5 rounded-full flex items-center justify-center mb-6">
            <Clock className="text-black" size={28} />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3">Lifetime Warranty</h3>
          <p className="text-black/60 text-sm leading-relaxed">We stand behind our watches with a comprehensive lifetime mechanical warranty.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-black/5 rounded-full flex items-center justify-center mb-6">
            <Star className="text-black" size={28} />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3">Premium Service</h3>
          <p className="text-black/60 text-sm leading-relaxed">Experience white-glove service from our dedicated horological experts.</p>
        </div>
      </div>
    </div>
  </section>
);

const ProductGrid = ({ products, onAddToCart }: any) => (
  <section className="py-24 bg-[#f8f8f8]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-black/40 uppercase mb-2 block">Curated Selection</span>
          <h2 className="text-4xl font-serif font-bold text-black">Masterpieces of Horology</h2>
        </div>
        <div className="flex gap-4">
          {['All', 'Luxury', 'Sport', 'Classic'].map(cat => (
            <button key={cat} className="text-sm font-medium text-black/40 hover:text-black transition-colors px-4 py-2 rounded-full border border-black/5 hover:border-black/20">
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product: Product) => (
          <motion.div 
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group bg-white rounded-3xl overflow-hidden border border-black/5 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#f0f0f0]">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest rounded-full">
                  {product.category}
                </span>
              </div>
              <button 
                onClick={() => onAddToCart(product)}
                className="absolute bottom-6 left-6 right-6 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest translate-y-20 group-hover:translate-y-0 transition-transform duration-500 rounded-xl flex items-center justify-center space-x-2"
              >
                <Plus size={16} />
                <span>Add to Collection</span>
              </button>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1">{product.brand}</p>
                  <h3 className="text-xl font-serif font-bold text-black">{product.name}</h3>
                </div>
                <p className="text-lg font-medium text-black">${product.price.toLocaleString()}</p>
              </div>
              <p className="text-black/50 text-sm line-clamp-2 leading-relaxed">{product.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CartPage = ({ cart, onRemove, onUpdateQuantity, onCheckout }: any) => {
  const total = cart.reduce((acc: number, item: any) => acc + item.price * item.quantity, 0);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold mb-12">Your Collection</h1>
        
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-black/5 rounded-3xl">
            <ShoppingCart size={48} className="mx-auto text-black/20 mb-6" />
            <p className="text-black/60 mb-8">Your collection is currently empty.</p>
            <Link to="/" className="px-8 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full">
              Browse Watches
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {cart.map((item: any) => (
              <div key={item.id} className="flex items-center space-x-6 py-6 border-b border-black/5">
                <div className="w-24 h-24 bg-black/5 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-serif font-bold">{item.name}</h3>
                  <p className="text-sm text-black/40 mb-2">{item.brand}</p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-black/10 rounded-lg overflow-hidden">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-black/5">-</button>
                      <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-black/5">+</button>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-red-500 hover:text-red-600">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-lg font-medium">${(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
            
            <div className="pt-8 space-y-4">
              <div className="flex justify-between text-black/60">
                <span>Subtotal</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-black/60">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between text-2xl font-serif font-bold pt-4 border-t border-black/5">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full py-5 bg-black text-white text-sm font-bold uppercase tracking-widest rounded-2xl hover:bg-black/90 transition-all mt-8"
              >
                Complete Acquisition
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AdminPanel = ({ products, orders, onAddProduct, onDeleteProduct, onUpdateOrderStatus }: any) => {
  const [newProduct, setNewProduct] = useState({
    name: '', brand: '', price: 0, description: '', imageUrl: '', category: 'Luxury', stock: 10
  });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-serif font-bold">Admin Dashboard</h1>
          <div className="flex space-x-4">
            <div className="bg-white px-6 py-4 rounded-2xl border border-black/5">
              <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1">Total Products</p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
            <div className="bg-white px-6 py-4 rounded-2xl border border-black/5">
              <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1">Active Orders</p>
              <p className="text-2xl font-bold">{orders.length}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Add Product Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl border border-black/5 sticky top-32">
              <h2 className="text-xl font-serif font-bold mb-6">Add New Timepiece</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1 block">Name</label>
                  <input 
                    type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                    className="w-full px-4 py-3 bg-black/5 border-none rounded-xl focus:ring-2 focus:ring-black/10 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1 block">Brand</label>
                  <input 
                    type="text" value={newProduct.brand} onChange={e => setNewProduct({...newProduct, brand: e.target.value})}
                    className="w-full px-4 py-3 bg-black/5 border-none rounded-xl focus:ring-2 focus:ring-black/10 outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1 block">Price ($)</label>
                    <input 
                      type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                      className="w-full px-4 py-3 bg-black/5 border-none rounded-xl focus:ring-2 focus:ring-black/10 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1 block">Stock</label>
                    <input 
                      type="number" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                      className="w-full px-4 py-3 bg-black/5 border-none rounded-xl focus:ring-2 focus:ring-black/10 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1 block">Category</label>
                  <select 
                    value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                    className="w-full px-4 py-3 bg-black/5 border-none rounded-xl focus:ring-2 focus:ring-black/10 outline-none"
                  >
                    <option>Luxury</option>
                    <option>Sport</option>
                    <option>Classic</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1 block">Image URL</label>
                  <input 
                    type="text" value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})}
                    className="w-full px-4 py-3 bg-black/5 border-none rounded-xl focus:ring-2 focus:ring-black/10 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-black/40 uppercase tracking-widest mb-1 block">Description</label>
                  <textarea 
                    value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                    className="w-full px-4 py-3 bg-black/5 border-none rounded-xl focus:ring-2 focus:ring-black/10 outline-none h-24 resize-none"
                  />
                </div>
                <button 
                  onClick={() => { onAddProduct(newProduct); setNewProduct({name: '', brand: '', price: 0, description: '', imageUrl: '', category: 'Luxury', stock: 10}); }}
                  className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black/90 transition-all"
                >
                  Add Product
                </button>
              </div>
            </div>
          </div>

          {/* Product List & Orders */}
          <div className="lg:col-span-2 space-y-12">
            {/* Orders Section */}
            <div className="bg-white p-8 rounded-3xl border border-black/5">
              <h2 className="text-xl font-serif font-bold mb-6">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-black/5">
                      <th className="pb-4 text-[10px] font-bold text-black/40 uppercase tracking-widest">Customer</th>
                      <th className="pb-4 text-[10px] font-bold text-black/40 uppercase tracking-widest">Total</th>
                      <th className="pb-4 text-[10px] font-bold text-black/40 uppercase tracking-widest">Status</th>
                      <th className="pb-4 text-[10px] font-bold text-black/40 uppercase tracking-widest text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order: Order) => (
                      <tr key={order.id} className="border-b border-black/5 last:border-0">
                        <td className="py-4">
                          <p className="font-medium">{order.customerName}</p>
                          <p className="text-xs text-black/40">{order.customerEmail}</p>
                        </td>
                        <td className="py-4 font-medium">${order.totalAmount.toLocaleString()}</td>
                        <td className="py-4">
                          <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full ${
                            order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <select 
                            value={order.status} 
                            onChange={(e) => onUpdateOrderStatus(order.id, e.target.value)}
                            className="text-xs bg-black/5 border-none rounded-lg p-1 outline-none"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Products List */}
            <div className="bg-white p-8 rounded-3xl border border-black/5">
              <h2 className="text-xl font-serif font-bold mb-6">Inventory Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {products.map((product: Product) => (
                  <div key={product.id} className="flex items-center space-x-4 p-4 bg-black/5 rounded-2xl">
                    <img src={product.imageUrl} alt={product.name} className="w-16 h-16 object-cover rounded-lg" referrerPolicy="no-referrer" />
                    <div className="flex-grow">
                      <h4 className="font-bold text-sm">{product.name}</h4>
                      <p className="text-xs text-black/40">${product.price.toLocaleString()}</p>
                    </div>
                    <button onClick={() => onDeleteProduct(product.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-black text-white pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif font-bold tracking-tighter uppercase mb-6">Chronos</h2>
          <p className="text-white/40 max-w-sm leading-relaxed mb-8">
            Curating the world's most exceptional timepieces since 1970. Our commitment to horological excellence and heritage remains timeless.
          </p>
          <div className="flex space-x-4">
            {['Instagram', 'Twitter', 'LinkedIn'].map(social => (
              <a key={social} href="#" className="text-xs font-bold uppercase tracking-widest hover:text-white/60 transition-colors">{social}</a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">Boutique</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><Link to="/" className="hover:text-white transition-colors">Collection</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Heritage</Link></li>
            <li><Link to="/service" className="hover:text-white transition-colors">Service Center</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">Inquiries</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li>Concierge: +1 (800) CHRONOS</li>
            <li>Email: alvin.rudra@gmail.com</li>
            <li>Visit: 5th Ave, New York</li>
          </ul>
        </div>
      </div>
      <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">© 2026 Chronos Boutique. All Rights Reserved.</p>
        <div className="flex space-x-8 text-[10px] font-bold uppercase tracking-widest text-white/20">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(prods);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user?.email === "meghan.ctg@gmail.com") {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const ords = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
        setOrders(ords);
      });
      return () => unsubscribe();
    }
  }, [user]);

  useEffect(() => {
    // Seed sample data if empty
    if (products.length === 0 && !loading) {
      const samples = [
        {
          name: "Submariner Date",
          brand: "Rolex",
          price: 14500,
          description: "The benchmark among divers' watches, the Submariner Date is a paragon of robustness and functionality.",
          imageUrl: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800",
          category: "Sport",
          stock: 5,
          createdAt: serverTimestamp()
        },
        {
          name: "Speedmaster Moonwatch",
          brand: "Omega",
          price: 7200,
          description: "The Speedmaster is one of OMEGA’s most iconic timepieces, having been a part of all six lunar missions.",
          imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800",
          category: "Luxury",
          stock: 8,
          createdAt: serverTimestamp()
        },
        {
          name: "Royal Oak",
          brand: "Audemars Piguet",
          price: 45000,
          description: "With its steel case, octagonal bezel, and 'Tapisserie' dial, it overturned the prevailing codes in 1972.",
          imageUrl: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=800",
          category: "Luxury",
          stock: 2,
          createdAt: serverTimestamp()
        }
      ];
      samples.forEach(s => addDoc(collection(db, 'products'), s));
    }
  }, [products.length, loading]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = async () => {
    if (!user) {
      handleLogin();
      return;
    }

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const orderData: Order = {
      customerName: user.displayName || 'Anonymous',
      customerEmail: user.email || '',
      items: cart.map(item => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity })),
      totalAmount: total,
      status: 'pending',
      createdAt: serverTimestamp()
    };

    try {
      // 1. Save to Firestore
      await addDoc(collection(db, 'orders'), orderData);
      
      // 2. Notify Backend (to send email to alvin.rudra@gmail.com)
      await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: orderData })
      });

      setCart([]);
      alert("Order placed successfully! A notification has been sent to our boutique.");
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  const addProduct = async (prod: any) => {
    try {
      await addDoc(collection(db, 'products'), {
        ...prod,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Failed to add product:", error);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'orders', id), { status });
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <Router>
      <div className="font-sans text-black selection:bg-black selection:text-white">
        <Navbar cartCount={cart.length} user={user} onLogin={handleLogin} onLogout={handleLogout} />
        
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Features />
              <ProductGrid products={products} onAddToCart={addToCart} />
            </>
          } />
          <Route path="/cart" element={
            <CartPage 
              cart={cart} 
              onRemove={removeFromCart} 
              onUpdateQuantity={updateCartQuantity} 
              onCheckout={handleCheckout} 
            />
          } />
          <Route path="/admin" element={
            user?.email === "meghan.ctg@gmail.com" ? (
              <AdminPanel 
                products={products} 
                orders={orders} 
                onAddProduct={addProduct} 
                onDeleteProduct={deleteProduct}
                onUpdateOrderStatus={updateOrderStatus}
              />
            ) : (
              <div className="pt-40 text-center h-screen">Access Denied</div>
            )
          } />
          <Route path="/about" element={
            <div className="pt-40 px-4 max-w-3xl mx-auto text-center h-screen">
              <h1 className="text-5xl font-serif font-bold mb-8">Our Heritage</h1>
              <p className="text-lg text-black/60 leading-relaxed">
                Founded on the principles of precision and artistry, Chronos has been at the forefront of luxury horology for over five decades. We believe that a watch is more than just a tool for telling time—it's a legacy on your wrist.
              </p>
            </div>
          } />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
