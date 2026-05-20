/**
 * 星露农场 - 主应用文件
 */

App({
  onLaunch() {
    console.log('星露农场启动');
    
    // 初始化云开发
    if (wx.cloud) {
      wx.cloud.init({
        env: 'stardew-farm-env',
        traceUser: true
      });
    }
    
    // 初始化游戏数据
    this.initGameData();
  },

  globalData: {
    // 游戏版本
    version: '1.0.0',
    
    // 玩家数据
    player: {
      name: '农场主',
      level: 1,
      exp: 0,
      gold: 500,
      energy: 100,
      maxEnergy: 100,
      position: { x: 10, y: 10 },
      direction: 'down',
      inventory: [],
      skills: {
        farming: 1,
        mining: 1,
        fishing: 1,
        foraging: 1,
        combat: 1
      }
    },
    
    // 农场数据
    farm: {
      type: 'standard',
      day: 1,
      season: 'spring',
      weather: 'sunny',
      year: 1,
      tiles: [],
      buildings: [],
      animals: [],
      crops: []
    },
    
    // 游戏配置
    config: {
      dayLength: 1200, // 游戏内一天的秒数
      timeScale: 60, // 时间缩放比例
      maxInventory: 36,
      maxEnergy: 100
    },
    
    // 村民数据
    villagers: [],
    
    // 任务数据
    quests: [],
    
    // 成就数据
    achievements: []
  },

  /**
   * 初始化游戏数据
   */
  initGameData() {
    // 从本地存储加载数据
    const playerData = wx.getStorageSync('playerData');
    const farmData = wx.getStorageSync('farmData');
    
    if (playerData) {
      this.globalData.player = playerData;
    }
    
    if (farmData) {
      this.globalData.farm = farmData;
    }
    
    // 初始化默认数据
    this.initDefaultData();
  },

  /**
   * 初始化默认数据
   */
  initDefaultData() {
    // 初始化背包
    if (this.globalData.player.inventory.length === 0) {
      this.globalData.player.inventory = [
        { id: 'hoe', name: '锄头', type: 'tool', quantity: 1 },
        { id: 'watering_can', name: '水壶', type: 'tool', quantity: 1 },
        { id: 'axe', name: '斧头', type: 'tool', quantity: 1 },
        { id: 'pickaxe', name: '镐子', type: 'tool', quantity: 1 },
        { id: 'fishing_rod', name: '钓竿', type: 'tool', quantity: 1 },
        { id: 'parsnip_seeds', name: '防风草种子', type: 'seed', quantity: 15 }
      ];
    }
    
    // 初始化农场地图
    if (this.globalData.farm.tiles.length === 0) {
      this.initFarmMap();
    }
  },

  /**
   * 初始化农场地图
   */
  initFarmMap() {
    const width = 30;
    const height = 20;
    const tiles = [];
    
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        tiles.push({
          x: x,
          y: y,
          type: 'grass',
          state: 'empty',
          crop: null,
          building: null
        });
      }
    }
    
    this.globalData.farm.tiles = tiles;
  },

  /**
   * 保存游戏数据
   */
  saveGameData() {
    wx.setStorageSync('playerData', this.globalData.player);
    wx.setStorageSync('farmData', this.globalData.farm);
  },

  /**
   * 获取玩家数据
   */
  getPlayer() {
    return this.globalData.player;
  },

  /**
   * 获取农场数据
   */
  getFarm() {
    return this.globalData.farm;
  },

  /**
   * 更新玩家金币
   */
  updateGold(amount) {
    this.globalData.player.gold += amount;
    this.saveGameData();
  },

  /**
   * 更新玩家体力
   */
  updateEnergy(amount) {
    this.globalData.player.energy = Math.max(0, 
      Math.min(this.globalData.player.maxEnergy, 
        this.globalData.player.energy + amount));
    this.saveGameData();
  },

  /**
   * 添加物品到背包
   */
  addItem(item) {
    const inventory = this.globalData.player.inventory;
    const existing = inventory.find(i => i.id === item.id);
    
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      if (inventory.length < this.globalData.config.maxInventory) {
        inventory.push(item);
      } else {
        wx.showToast({
          title: '背包已满',
          icon: 'none'
        });
        return false;
      }
    }
    
    this.saveGameData();
    return true;
  },

  /**
   * 移除物品
   */
  removeItem(itemId, quantity = 1) {
    const inventory = this.globalData.player.inventory;
    const index = inventory.findIndex(i => i.id === itemId);
    
    if (index > -1) {
      inventory[index].quantity -= quantity;
      if (inventory[index].quantity <= 0) {
        inventory.splice(index, 1);
      }
      this.saveGameData();
      return true;
    }
    
    return false;
  },

  /**
   * 获取物品数量
   */
  getItemQuantity(itemId) {
    const item = this.globalData.player.inventory.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  }
});