/**
 * 星露农场 - 背包页面
 */

Page({
  data: {
    // 背包数据
    inventory: [],
    maxSlots: 36,
    
    // 当前选中
    selectedSlot: -1,
    selectedItem: null,
    
    // 物品分类
    categories: [
      { id: 'all', name: '全部' },
      { id: 'tools', name: '工具' },
      { id: 'seeds', name: '种子' },
      { id: 'crops', name: '作物' },
      { id: 'materials', name: '材料' },
      { id: 'food', name: '食物' }
    ],
    currentCategory: 'all',
    
    // 物品详情
    showItemDetail: false
  },

  onLoad() {
    console.log('Inventory page loaded');
    this.loadInventory();
  },

  onShow() {
    console.log('Inventory page shown');
    this.loadInventory();
  },

  /**
   * 加载背包数据
   */
  loadInventory() {
    const app = getApp();
    const player = app.getPlayer();
    
    // 填充空槽位
    const inventory = [...player.inventory];
    while (inventory.length < this.data.maxSlots) {
      inventory.push(null);
    }
    
    this.setData({
      inventory: inventory
    });
  },

  /**
   * 选择物品槽位
   */
  selectSlot(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.inventory[index];
    
    this.setData({
      selectedSlot: index,
      selectedItem: item,
      showItemDetail: !!item
    });
  },

  /**
   * 切换分类
   */
  switchCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      currentCategory: category
    });
    
    this.filterInventory(category);
  },

  /**
   * 过滤背包物品
   */
  filterInventory(category) {
    const app = getApp();
    const player = app.getPlayer();
    
    let filtered = [...player.inventory];
    
    if (category !== 'all') {
      filtered = filtered.filter(item => {
        if (!item) return false;
        
        switch (category) {
          case 'tools':
            return item.type === 'tool';
          case 'seeds':
            return item.type === 'seed';
          case 'crops':
            return item.type === 'crop';
          case 'materials':
            return item.type === 'material';
          case 'food':
            return item.type === 'food';
          default:
            return true;
        }
      });
    }
    
    // 填充空槽位
    while (filtered.length < this.data.maxSlots) {
      filtered.push(null);
    }
    
    this.setData({
      inventory: filtered
    });
  },

  /**
   * 使用物品
   */
  useItem() {
    const { selectedItem, selectedSlot } = this.data;
    
    if (!selectedItem) return;
    
    switch (selectedItem.type) {
      case 'food':
        this.eatFood(selectedItem);
        break;
      case 'seed':
        this.plantSeed(selectedItem);
        break;
      default:
        wx.showToast({
          title: '无法使用此物品',
          icon: 'none'
        });
    }
  },

  /**
   * 吃食物
   */
  eatFood(item) {
    const app = getApp();
    
    // 恢复体力
    const energyRestore = item.energy || 20;
    app.updateEnergy(energyRestore);
    
    // 移除物品
    app.removeItem(item.id, 1);
    
    wx.showToast({
      title: `恢复了${energyRestore}点体力`,
      icon: 'success'
    });
    
    // 刷新背包
    this.loadInventory();
    
    this.setData({
      showItemDetail: false,
      selectedSlot: -1,
      selectedItem: null
    });
  },

  /**
   * 种植种子
   */
  plantSeed(item) {
    wx.showToast({
      title: '请在农场中使用种子',
      icon: 'none'
    });
  },

  /**
   * 丢弃物品
   */
  discardItem() {
    const { selectedItem, selectedSlot } = this.data;
    
    if (!selectedItem) return;
    
    wx.showModal({
      title: '丢弃物品',
      content: `确定要丢弃 ${selectedItem.name} 吗？`,
      confirmText: '丢弃',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          app.removeItem(selectedItem.id, selectedItem.quantity);
          
          wx.showToast({
            title: '物品已丢弃',
            icon: 'success'
          });
          
          // 刷新背包
          this.loadInventory();
          
          this.setData({
            showItemDetail: false,
            selectedSlot: -1,
            selectedItem: null
          });
        }
      }
    });
  },

  /**
   * 关闭物品详情
   */
  closeItemDetail() {
    this.setData({
      showItemDetail: false,
      selectedSlot: -1,
      selectedItem: null
    });
  },

  /**
   * 排序背包
   */
  sortInventory() {
    const app = getApp();
    const player = app.getPlayer();
    
    // 过滤空物品
    let inventory = player.inventory.filter(item => item !== null);
    
    // 排序
    inventory.sort((a, b) => {
      // 先按类型排序
      const typeOrder = { tool: 0, seed: 1, crop: 2, material: 3, food: 4 };
      const typeA = typeOrder[a.type] || 5;
      const typeB = typeOrder[b.type] || 5;
      
      if (typeA !== typeB) {
        return typeA - typeB;
      }
      
      // 再按名称排序
      return a.name.localeCompare(b.name);
    });
    
    // 更新背包
    player.inventory = inventory;
    app.saveGameData();
    
    // 刷新显示
    this.loadInventory();
    
    wx.showToast({
      title: '背包已排序',
      icon: 'success'
    });
  },

  /**
   * 获取物品品质颜色
   */
  getQualityColor(quality) {
    switch (quality) {
      case 'iridium': return '#8B5CF6';
      case 'gold': return '#FFD700';
      case 'silver': return '#C0C0C0';
      default: return '#FFFFFF';
    }
  },

  /**
   * 获取物品品质名称
   */
  getQualityName(quality) {
    switch (quality) {
      case 'iridium': return '铱星';
      case 'gold': return '金星';
      case 'silver': return '银星';
      default: return '普通';
    }
  }
});