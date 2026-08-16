// src/pages/POSPage.jsx
import React, { useState, useEffect } from 'react';
import { usePOSStore } from '../stores/posStore';
import { useUIStore } from '../stores/uiStore';
import { menuService } from '../services/menuService';
import { tableService } from '../services/tableService'
import { orderService } from '../services/orderService';

// POS Components
import TableGrid from '../components/pos/TableGrid';
import MenuCategoryTabs from '../components/pos/MenuCategoryTabs';
import MenuGrid from '../components/pos/MenuGrid';
import CartPanel from '../components/pos/CartPanel';
import ItemCustomizationModal from '../components/pos/ItemCustomizationModal';
import PaymentModal from '../components/pos/PaymentModal';

const extractArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.content)) return payload.content;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

const normalizeMenuItem = (item) => ({
  ...item,
  // id here is branch-menu-row id from backend payload
  id: item?.id ?? item?._id,
  menuItemId: item?.menuItem?.id ?? item?.menuItemId ?? item?.id,
  name: item?.menuItem?.name ?? item?.name ?? 'Unnamed item',
  description: item?.menuItem?.description ?? item?.description ?? '',
  price: Number(item?.price ?? item?.menuItem?.price ?? item?.basePrice ?? 0),
  image: item?.menuItem?.image ?? item?.image ?? item?.imageUrl ?? '',
  isVeg: item?.menuItem?.isVeg ?? item?.isVeg ?? item?.veg ?? item?.vegetarian,
  available: item?.available ?? item?.isAvailable ?? item?.menuItem?.active ?? item?.active ?? true,
  categoryId:
    item?.menuItem?.category?.id ??
    item?.categoryId ??
    item?.category?.id ??
    item?.category?._id ??
    null,
  categoryName: item?.menuItem?.category?.name ?? item?.category?.name ?? '',
});

const normalizeCategory = (category) => ({
  ...category,
  id: category?.id ?? category?._id ?? category?.categoryId,
  name: category?.name ?? 'Category',
  active: category?.active ?? true,
  itemCount: category?.itemCount ?? category?.count ?? 0,
});

const normalizeTable = (table) => ({
  ...table,
  id: table?.id ?? table?._id,
  // UI expects table.number, backend sends table.name like "T1"
  number: table?.number ?? table?.name ?? `Table-${table?.id ?? 'NA'}`,
  name: table?.name ?? table?.number ?? '',
  capacity: Number(table?.capacity ?? 0),
  // Backend sends uppercase enum values (AVAILABLE), UI constants are lowercase
  status: String(table?.status ?? 'available').toLowerCase(),
  active: table?.active ?? true,
});

const POSPage = () => {
  const [activeView, setActiveView] = useState('tables'); // 'tables' or 'menu'
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [customizationItem, setCustomizationItem] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Store hooks
  const selectedTable = usePOSStore((state) => state.selectedTable);
  const cart = usePOSStore((state) => state.cart);
  const tables = usePOSStore((state) => state.tables);
  const setSelectedTable = usePOSStore((state) => state.setSelectedTable);
  const setTables = usePOSStore((state) => state.setTables);
  const addToCart = usePOSStore((state) => state.addToCart);
  const updateCartItemQuantity = usePOSStore((state) => state.updateCartItemQuantity);
  const removeFromCart = usePOSStore((state) => state.removeFromCart);
  const clearCart = usePOSStore((state) => state.clearCart);
  const clearSelectedTable = usePOSStore((state) => state.clearSelectedTable);

  const showSuccess = useUIStore((state) => state.showSuccess);
  const showError = useUIStore((state) => state.showError);
  const setLoading = useUIStore((state) => state.setLoading);

  // Load tables and menu on mount
  useEffect(() => {
    loadTables();
    loadMenu();
    loadCategories();
  }, []);

  const loadTables = async () => {
    const result = await tableService.getTables();
    if (import.meta.env.DEV) {
      console.log('[POS] getTables raw result:', result);
    }
    if (result.success) {
      const normalizedTables = extractArray(result.data)
        .map(normalizeTable)
        .filter((table) => table.active);
      if (import.meta.env.DEV) {
        console.log('[POS] getTables normalized tables:', normalizedTables);
      }
      setTables(normalizedTables);
    } else {
      showError(result.error || 'Failed to load tables');
    }
  };

  const loadMenu = async () => {
    const result = await menuService.getMenuItems();
    if (import.meta.env.DEV) {
      console.log('[POS] getMenuItems raw result:', result);
    }
    if (result.success) {
      const normalizedItems = extractArray(result.data).map(normalizeMenuItem);
      if (import.meta.env.DEV) {
        console.log('[POS] getMenuItems normalized items:', normalizedItems);
      }
      setMenuItems(normalizedItems);
    } else {
      showError(result.error || 'Failed to load menu items');
    }
  };

  const loadCategories = async () => {
    const result = await menuService.getCategories();
    if (import.meta.env.DEV) {
      console.log('[POS] getCategories raw result:', result);
    }
    if (result.success) {
      const normalizedCategories = extractArray(result.data)
        .map(normalizeCategory)
        .filter((category) => category.active);
      if (import.meta.env.DEV) {
        console.log('[POS] getCategories normalized categories:', normalizedCategories);
      }
      setCategories(normalizedCategories);
    } else {
      showError(result.error || 'Failed to load categories');
    }
  };

  const handleSelectTable = (table) => {
    setSelectedTable(table);
    setActiveView('menu');
  };

  const handleAddToCart = (item) => {
    const hasVariants = item.variants && item.variants.length > 0;
    const hasAddons = item.addons && item.addons.length > 0;

    if (hasVariants || hasAddons) {
      setCustomizationItem(item);
    } else {
      addToCart({ ...item, quantity: 1 });
      showSuccess(`${item.name} added to cart`);
    }
  };

  const handleCustomizationComplete = (customizedItem) => {
    addToCart(customizedItem);
    showSuccess(`${customizedItem.name} added to cart`);
    setCustomizationItem(null);
  };

  const handleCheckout = () => {
    if (!selectedTable) {
      showError('Please select a table first');
      return;
    }
    if (cart.length === 0) {
      showError('Cart is empty');
      return;
    }
    setShowPaymentModal(true);
  };

  const handleConfirmPayment = async (paymentData) => {
    setLoading(true, 'Processing payment...');

    const orderData = {
      table: selectedTable,
      items: cart.map(item => ({
        menuItemId: item.menuItemId ?? item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.selectedVariant?.price || item.price,
        variant: item.selectedVariant?.name,
        addons: item.selectedAddons?.map(a => a.name),
        total: (item.selectedVariant?.price || item.price) * item.quantity +
               (item.selectedAddons?.reduce((s, a) => s + a.price, 0) || 0) * item.quantity
      })),
      payment: paymentData
    };

    const result = await orderService.createOrder(orderData);

    setLoading(false);

    if (result.success) {
      showSuccess('Order placed successfully!');
      setShowPaymentModal(false);
      clearCart();
      clearSelectedTable();
      setActiveView('tables');
    } else {
      showError(result.error || 'Failed to place order');
    }
  };

  const filteredMenuItems = activeCategory
    ? menuItems.filter(item => String(item.categoryId) === String(activeCategory.id))
    : menuItems;

  return (
    <div className="flex h-full">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* View Toggle */}
            <button
              onClick={() => setActiveView('tables')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeView === 'tables'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tables
            </button>
            <button
              onClick={() => setActiveView('menu')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeView === 'menu'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Menu
            </button>
          </div>

          {/* Search Bar - Only in menu view */}
          {activeView === 'menu' && (
            <div className="flex-1 max-w-md mx-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search menu items..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          )}
        </div>

        {/* Category Tabs - Only in menu view */}
        {activeView === 'menu' && (
          <MenuCategoryTabs
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          {activeView === 'tables' ? (
            <TableGrid
              tables={tables}
              selectedTable={selectedTable}
              onSelectTable={handleSelectTable}
            />
          ) : (
            <MenuGrid
              items={filteredMenuItems}
              searchQuery={searchQuery}
              onAddToCart={handleAddToCart}
            />
          )}
        </div>
      </div>

      {/* Cart Panel */}
      <CartPanel
        cart={cart}
        selectedTable={selectedTable}
        onUpdateQuantity={updateCartItemQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        onClearCart={clearCart}
      />

      {/* Modals */}
      {customizationItem && (
        <ItemCustomizationModal
          item={customizationItem}
          isOpen={!!customizationItem}
          onClose={() => setCustomizationItem(null)}
          onAddToCart={handleCustomizationComplete}
        />
      )}

      {showPaymentModal && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          orderData={{ cart, table: selectedTable }}
          onConfirmPayment={handleConfirmPayment}
        />
      )}
    </div>
  );
};

export default POSPage;
