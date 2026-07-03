import React, { useState, useMemo } from 'react';
import { useToast } from '../components/Toast';

// Default initial data structures mirroring catalog.js
const DEFAULT_STORES = [
  {
    id: 'mama_cass',
    name: 'Mama Cass Kitchen',
    rating: '4.8',
    type: 'Nigerian • 20-30 mins',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU-ElGMBxTELM7EYxFWJH1SZlKcX4_xPd3ly6cQ-C74_PfAXrP1tpT4B-QGk3Hdeozbv3ict0mOyzqYYYkozbvrS5b48LHeJjyCx4iSS_CxBxGJtG9WZTXKyrqFbUC9KVAWc3akGvONWZPWN6i_6e0jcsoRTk21O1EC9m4n85uX-XeGmbikAmb7cp5hjKfTONhInBv8lJdLP45-ZdoBZeMe0ZTdEmiYPZ3WOrcOIDm9zU8a_PzYUY4FtfQjlvzGY45zf8G7fE_LIa-',
    categories: ['food', 'popular']
  },
  {
    id: 'shoprite',
    name: 'Shoprite Osogbo',
    rating: '4.5',
    type: 'Groceries • 45-55 mins',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFpBaZL_Ovxs9su9TNOIrQOmTT6ejeYr6zyjP5YPZP6UnUGI9PPrMrCc04SAtiqyfdgu51RiUI6zbpTrFquX2Jg5NXZAbO7fQvDhbSPWGML-aiiDp1q7xEFP9KLfKFwhlo2IiW-tusAkMvHUR3D-y_6-qK0kI4yxZwpTxFrNmB5EswH3r-xxF8KzHnRrlznhDD2Zzu0rz9WKHhTB5BM2kEy6KoKV0AfwOJVVn4T58GNpWdoMpyfbOysVAujZouh_tgtQC5FCzYssG',
    categories: ['groceries', 'popular']
  },
  {
    id: 'pizza_house',
    name: 'Pizza House',
    rating: '4.9',
    type: 'Italian • 15-25 mins',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQNEdWP_-6MmdnTUtt4NwarCaOdF7JZ2sYZMTOncJ8DsWG_YlLQzuMJOQn4Zneafd1ZQ5UhwtWZ7xF76yvbI31RLCCtJ2DiYNugk8ZJVq23zR4n9ldZRDH5wChrerAvMkk0LfCpFTlJ83rL6enOicGcwpP1HP9qI2B1UjZjEEnCCRGLBbqwWfpOSPuVuV0I7kU-vhx5plF7F6j9H8qEWertMI84Z49X10FcTy_bpvDfosr29VtfW3kRh8442Bs3OkZMz8FjYhNix4Q',
    categories: ['food', 'popular']
  }
];

const DEFAULT_MENU_ITEMS = {
  mama_cass: [
    { id: 'jollof', name: 'Signature Jollof Rice', description: 'Authentic firewood smoked jollof rice served with chicken.', price: 4500, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDequoRLhjG0njs67HCrZffFuwFon6pr5LxuCzEdVJeoHYVez8QtNer-WQpCqzmAUWc7ou1AJZxKO-eXSTVZZ_YsJEsbIQr8iizs730RkMEZzJXORqWIUNTknRfX0OEjQ4NZPNa-zERDxI2J8hZU-bJnePIv0J33Wfs-v3MuiCGYFuzyFJK3lKQsEE9FDdrpoWVn4v9q6lBd48_c80vGc5-TGN9sahG4Sfg4zIK8NOu06flqWnqSLcfq2-FRzJL_1f1qLjyJXSiQ9ta' },
    { id: 'egusi', name: 'Special Egusi Soup', description: 'Rich melon seed soup. Served with pounded yam.', price: 5200, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYxPjDmh4iiyxg_yJQyYaIntClrhwycN8CIsXY4zjr_qPeAclyCvTcef-2fTarM_IKs6k2tuU9XwY9DuQU2kNdDmITmy9S6xWgzRUvjVaJ-DWt904fb7I69xYFWySkDbEqy2N6UpZofRBVJDbV7Pfj_XOj3A2j-aDr0tD6rsimgrDYdsMgwwtHW7PQeD7mPQOWV0M1eH0-9qFLNsQ0PkCUJsqTVXY-RoARyOgS9__R5tn5RSgbqUD6WATWFB7eeSCzAHbJB55o3bYn' }
  ],
  shoprite: [
    { id: 'flour', name: 'Golden Penny Flour (2kg)', description: 'High quality baking flour.', price: 2800, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU-ElGMBxTELM7EYxFWJH1SZlKcX4_xPd3ly6cQ-C74_PfAXrP1tpT4B-QGk3Hdeozbv3ict0mOyzqYYYkozbvrS5b48LHeJjyCx4iSS_CxBxGJtG9WZTXKyrqFbUC9KVAWc3akGvONWZPWN6i_6e0jcsoRTk21O1EC9m4n85uX-XeGmbikAmb7cp5hjKfTONhInBv8lJdLP45-ZdoBZeMe0ZTdEmiYPZ3WOrcOIDm9zU8a_PzYUY4FtfQjlvzGY45zf8G7fE_LIa-' }
  ],
  pizza_house: [
    { id: 'pepperoni', name: 'Pepperoni Pizza Feast', description: 'Loaded with beef pepperoni, mozzarella cheese.', price: 7500, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQNEdWP_-6MmdnTUtt4NwarCaOdF7JZ2sYZMTOncJ8DsWG_YlLQzuMJOQn4Zneafd1ZQ5UhwtWZ7xF76yvbI31RLCCtJ2DiYNugk8ZJVq23zR4n9ldZRDH5wChrerAvMkk0LfCpFTlJ83rL6enOicGcwpP1HP9qI2B1UjZjEEnCCRGLBbqwWfpOSPuVuV0I7kU-vhx5plF7F6j9H8qEWertMI84Z49X10FcTy_bpvDfosr29VtfW3kRh8442Bs3OkZMz8FjYhNix4Q' }
  ]
};

export default function Catalog() {
  const [activeTab, setActiveTab] = useState('stores'); // 'stores' | 'products' | 'sync'
  
  // Store lists loaded from customer local storage or defaults
  const [stores, setStores] = useState(() => {
    const saved = localStorage.getItem('jlf_catalog_stores');
    return saved ? JSON.parse(saved) : DEFAULT_STORES;
  });

  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem('jlf_catalog_menu');
    return saved ? JSON.parse(saved) : DEFAULT_MENU_ITEMS;
  });

  // Selected store for managing products
  const [selectedStoreId, setSelectedStoreId] = useState(stores[0]?.id || 'mama_cass');
  const { addToast } = useToast();

  // Store forms states
  const [storeName, setStoreName] = useState('');
  const [storeRating, setStoreRating] = useState('4.8');
  const [storeType, setStoreType] = useState('Nigerian • 20-30 mins');
  const [storeImage, setStoreImage] = useState('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=300&auto=format&fit=crop');

  // Product form states
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodImage, setProdImage] = useState('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop');

  const handleAddStore = (e) => {
    e.preventDefault();
    if (!storeName.trim()) return;
    
    const storeId = storeName.toLowerCase().replace(/\s+/g, '_');
    const newStore = {
      id: storeId,
      name: storeName,
      rating: storeRating,
      type: storeType,
      image: storeImage,
      categories: ['food']
    };

    const updated = [...stores, newStore];
    setStores(updated);
    localStorage.setItem('jlf_catalog_stores', JSON.stringify(updated));

    // Initialize empty product array for new store
    const updatedMenu = { ...menuItems, [storeId]: [] };
    setMenuItems(updatedMenu);
    localStorage.setItem('jlf_catalog_menu', JSON.stringify(updatedMenu));

    addToast(`New Store "${storeName}" added successfully!`);
    setStoreName('');
  };

  const handleDeleteStore = (storeId, name) => {
    const updated = stores.filter(s => s.id !== storeId);
    setStores(updated);
    localStorage.setItem('jlf_catalog_stores', JSON.stringify(updated));

    const updatedMenu = { ...menuItems };
    delete updatedMenu[storeId];
    setMenuItems(updatedMenu);
    localStorage.setItem('jlf_catalog_menu', JSON.stringify(updatedMenu));

    addToast(`Store "${name}" deleted.`);
    if (selectedStoreId === storeId && updated.length > 0) {
      setSelectedStoreId(updated[0].id);
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!prodName.trim() || !prodPrice) return;

    const prodId = prodName.toLowerCase().replace(/\s+/g, '_');
    const newProduct = {
      id: prodId,
      name: prodName,
      description: prodDesc,
      price: parseFloat(prodPrice),
      image: prodImage
    };

    const currentMenu = menuItems[selectedStoreId] || [];
    const updatedMenu = {
      ...menuItems,
      [selectedStoreId]: [...currentMenu, newProduct]
    };

    setMenuItems(updatedMenu);
    localStorage.setItem('jlf_catalog_menu', JSON.stringify(updatedMenu));

    addToast(`Product "${prodName}" added to catalog!`);
    setProdName('');
    setProdDesc('');
    setProdPrice('');
  };

  const handleDeleteProduct = (prodId, name) => {
    const currentMenu = menuItems[selectedStoreId] || [];
    const updatedMenu = {
      ...menuItems,
      [selectedStoreId]: currentMenu.filter(p => p.id !== prodId)
    };
    setMenuItems(updatedMenu);
    localStorage.setItem('jlf_catalog_menu', JSON.stringify(updatedMenu));
    addToast(`Product "${name}" removed.`);
  };

  // Compile shared code database block
  const generatedCode = useMemo(() => {
    return `// Centralized Store and Product Catalog Database for JLF Logistics System

export const INITIAL_STORES = ${JSON.stringify(stores, null, 2)};

export const INITIAL_MENU_ITEMS = ${JSON.stringify(menuItems, null, 2)};
`;
  }, [stores, menuItems]);

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    addToast('Catalog database code copied! Give this to Antigravity to sync the codebase.', 'success');
  };

  return (
    <div className="space-y-6 animate-toast-in text-on-surface">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-outline-variant/10 pb-4">
        <div>
          <h3 className="text-xl font-headline font-black text-primary uppercase">Merchant Catalog Manager</h3>
          <p className="text-xs text-on-surface-variant">Add new restaurants/supermarkets, edit food listings, and update product items</p>
        </div>

        {/* Action tabs */}
        <div className="flex bg-surface-container-high p-1 rounded-xl shadow-inner border border-outline-variant/5">
          <button
            onClick={() => setActiveTab('stores')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'stores' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-outline hover:text-primary'
            }`}
          >
            Manage Stores
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'products' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-outline hover:text-primary'
            }`}
          >
            Manage Products
          </button>
          <button
            onClick={() => setActiveTab('sync')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'sync' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-outline hover:text-primary'
            }`}
          >
            Sync Codebase
          </button>
        </div>
      </div>

      {activeTab === 'stores' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Add Store Form */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-4">
            <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
              Add New Restaurant / Store
            </h4>
            <form onSubmit={handleAddStore} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Merchant Name</label>
                <input
                  type="text"
                  placeholder="e.g. Osun Diners Club"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Rating</label>
                <input
                  type="text"
                  placeholder="4.8"
                  value={storeRating}
                  onChange={(e) => setStoreRating(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Type / ETA Description</label>
                <input
                  type="text"
                  placeholder="e.g. African • 15-20 mins"
                  value={storeType}
                  onChange={(e) => setStoreType(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Cover Image URL</label>
                <input
                  type="text"
                  value={storeImage}
                  onChange={(e) => setStoreImage(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold text-xs py-3 rounded-xl shadow-md cursor-pointer transition-colors"
              >
                Register Merchant Store
              </button>
            </form>
          </div>

          {/* Stores Directory List */}
          <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-4">
            <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
              Registered Merchants Directory
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stores.map((s) => (
                <div key={s.id} className="p-4 bg-surface-container-low border border-outline-variant/10 rounded-xl flex gap-4 items-center">
                  <img src={s.image} alt={s.name} className="w-16 h-16 object-cover rounded-lg border border-outline-variant/20" />
                  <div className="flex-1">
                    <h5 className="text-xs font-black text-primary">{s.name}</h5>
                    <p className="text-[10px] text-outline mt-0.5">{s.type}</p>
                    <span className="inline-block mt-2 bg-secondary-container/25 text-on-secondary-container text-[8px] font-black px-2 py-0.5 rounded-full">
                      ★ {s.rating} Rating
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteStore(s.id, s.name)}
                    className="text-error hover:bg-error/10 p-2 rounded-lg cursor-pointer transition-colors"
                    title="Delete Merchant Store"
                  >
                    <span className="material-symbols-outlined text-sm font-bold">delete</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Select Merchant & Add Product form */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-4">
            <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
              Add New Product / Food
            </h4>

            {/* Merchant Dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Select Store / Merchant</label>
              <select
                value={selectedStoreId}
                onChange={(e) => setSelectedStoreId(e.target.value)}
                className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
              >
                {stores.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Product Name</label>
                <input
                  type="text"
                  placeholder="e.g. Spicy Peppered Suya"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Description</label>
                <textarea
                  placeholder="Freshly grilled flank steak seasoned with authentic yaji spice."
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2 outline-none focus:border-secondary-container h-20 resize-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Price (₦)</label>
                <input
                  type="number"
                  placeholder="4000"
                  value={prodPrice}
                  onChange={(e) => setProdPrice(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Photo Image URL</label>
                <input
                  type="text"
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-secondary-container"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold text-xs py-3 rounded-xl shadow-md cursor-pointer transition-colors"
              >
                Add Product to Catalog
              </button>
            </form>
          </div>

          {/* Selected Store Items List */}
          <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-4">
            <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
              Menu Inventory for "{stores.find(s => s.id === selectedStoreId)?.name || 'Selected Store'}"
            </h4>
            <div className="space-y-3">
              {(menuItems[selectedStoreId] || []).length > 0 ? (
                (menuItems[selectedStoreId] || []).map((p) => (
                  <div key={p.id} className="p-4 bg-surface-container-low border border-outline-variant/10 rounded-xl flex gap-4 items-center">
                    <img src={p.image} alt={p.name} className="w-14 h-14 object-cover rounded-lg border border-outline-variant/20" />
                    <div className="flex-1">
                      <h5 className="text-xs font-black text-primary">{p.name}</h5>
                      <p className="text-[10px] text-outline line-clamp-1 mt-0.5">{p.description}</p>
                      <p className="text-xs font-black text-secondary-container mt-1">₦{p.price.toLocaleString()}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(p.id, p.name)}
                      className="text-error hover:bg-error/10 p-2 rounded-lg cursor-pointer transition-colors"
                      title="Remove Product"
                    >
                      <span className="material-symbols-outlined text-sm font-bold">close</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-outline text-xs font-bold">
                  No products added to this store's inventory yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sync' && (
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-5">
          <div>
            <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
              Sync Config File to Workspace
            </h4>
            <p className="text-xs text-outline leading-relaxed mt-2">
              Whenever you add or delete stores or products, they are saved inside your browser session's local storage.
              To make them permanent inside the codebase file system (which survives browser caches being cleared), simply copy this compiled code block and let Antigravity (your AI companion) update the `catalog.js` file for you!
            </p>
          </div>

          {/* Generated Code Codeblock */}
          <div className="relative">
            <pre className="bg-surface-container-low p-4 rounded-2xl text-[10px] text-primary overflow-x-auto border border-outline-variant/20 max-h-96 no-scrollbar font-mono leading-normal">
              {generatedCode}
            </pre>
            <button
              onClick={handleCopyToClipboard}
              className="absolute top-3 right-3 bg-primary text-on-primary hover:bg-primary-container px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-md cursor-pointer transition-colors"
            >
              Copy Database Code
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
