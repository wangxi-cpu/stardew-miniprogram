/**
 * 星露农场 - 游戏主页面
 */

const GameEngine = require('../../utils/engine');
const TimeSystem = require('../../utils/time-system');
const PlantingSystem = require('../../utils/planting-system');

Page({
  data: {
    // 游戏状态
    gameTime: '06:00',
    gameDay: 1,
    gameSeason: '春季',
    gameWeather: '晴天',
    gameWeatherIcon: '☀️',
    playerGold: 500,
    playerEnergy: 100,
    playerMaxEnergy: 100,
    
    // 工具栏
    currentTool: 'hoe',
    tools: [
      { id: 'hoe', name: '锄头', icon: '/assets/images/tools/hoe.png' },
      { id: 'watering_can', name: '水壶', icon: '/assets/images/tools/watering_can.png' },
      { id: 'axe', name: '斧头', icon: '/assets/images/tools/axe.png' },
      { id: 'pickaxe', name: '镐子', icon: '/assets/images/tools/pickaxe.png' },
      { id: 'fishing_rod', name: '钓竿', icon: '/assets/images/tools/fishing_rod.png' }
    ],
    
    // 菜单状态
    showInventory: false,
    showShop: false,
    showVillagers: false,
    
    // 游戏引擎
    engine: null,
    canvas: null,
    ctx: null
  },

  onLoad() {
    console.log('Game page loaded');
    this.initGame();
  },

  onReady() {
    console.log('Game page ready');
    this.setupCanvas();
  },

  onShow() {
    console.log('Game page shown');
    if (this.data.engine) {
      this.data.engine.resume();
    }
  },

  onHide() {
    console.log('Game page hidden');
    if (this.data.engine) {
      this.data.engine.pause();
    }
  },

  /**
   * 初始化游戏
   */
  initGame() {
    // 创建游戏引擎
    const engine = new GameEngine();
    
    // 添加时间系统
    const timeSystem = new TimeSystem();
    engine.addSystem(timeSystem);
    
    // 添加种植系统
    const plantingSystem = new PlantingSystem();
    engine.addSystem(plantingSystem);
    
    // 监听游戏事件
    engine.on('timeUpdated', (data) => {
      this.updateTimeDisplay(data);
    });
    
    engine.on('dayChanged', (data) => {
      this.updateDayDisplay(data);
    });
    
    engine.on('seasonChanged', (data) => {
      this.updateSeasonDisplay(data);
    });
    
    // 保存引擎引用
    this.setData({ engine: engine });
    
    // 开始游戏循环
    engine.start();
    
    console.log('Game initialized');
  },

  /**
   * 设置画布
   */
  setupCanvas() {
    const query = wx.createSelectorQuery();
    query.select('#gameCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res[0]) {
          const canvas = res[0].node;
          const ctx = canvas.getContext('2d');
          
          // 设置画布大小
          const dpr = wx.getSystemInfoSync().pixelRatio;
          canvas.width = res[0].width * dpr;
          canvas.height = res[0].height * dpr;
          ctx.scale(dpr, dpr);
          
          this.setData({ canvas, ctx });
          
          // 开始渲染
          this.renderGame();
        }
      });
  },

  /**
   * 渲染游戏
   */
  renderGame() {
    const { canvas, ctx, engine } = this.data;
    if (!canvas || !ctx || !engine) return;
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景
    this.drawBackground(ctx);
    
    // 绘制农场
    this.drawFarm(ctx);
    
    // 绘制角色
    this.drawPlayer(ctx);
    
    // 绘制UI
    this.drawUI(ctx);
    
    // 继续渲染循环
    canvas.requestAnimationFrame(() => this.renderGame());
  },

  /**
   * 绘制背景
   */
  drawBackground(ctx) {
    const { canvas } = this.data;
    
    // 天空
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.3);
    
    // 地面
    ctx.fillStyle = '#90EE90';
    ctx.fillRect(0, canvas.height * 0.3, canvas.width, canvas.height * 0.7);
  },

  /**
   * 绘制农场
   */
  drawFarm(ctx) {
    // 绘制农田网格
    const gridSize = 32;
    const startX = 50;
    const startY = 100;
    
    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 15; x++) {
        const tileX = startX + x * gridSize;
        const tileY = startY + y * gridSize;
        
        // 绘制土地
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(tileX, tileY, gridSize, gridSize);
        
        // 绘制网格线
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 1;
        ctx.strokeRect(tileX, tileY, gridSize, gridSize);
      }
    }
  },

  /**
   * 绘制玩家
   */
  drawPlayer(ctx) {
    const playerX = 200;
    const playerY = 200;
    
    // 简单的玩家表示
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(playerX - 8, playerY - 16, 16, 32);
    
    // 头部
    ctx.fillStyle = '#FFE4C4';
    ctx.beginPath();
    ctx.arc(playerX, playerY - 20, 12, 0, Math.PI * 2);
    ctx.fill();
  },

  /**
   * 绘制UI
   */
  drawUI(ctx) {
    // 绘制状态栏
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, 300, 40);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '14px Arial';
    ctx.fillText(`金币: ${this.data.playerGold}`, 10, 25);
    ctx.fillText(`体力: ${this.data.playerEnergy}/${this.data.playerMaxEnergy}`, 100, 25);
    ctx.fillText(`${this.data.gameSeason} ${this.data.gameDay}日`, 200, 25);
  },

  /**
   * 更新时间显示
   */
  updateTimeDisplay(data) {
    this.setData({
      gameTime: data.timeString
    });
  },

  /**
   * 更新日期显示
   */
  updateDayDisplay(data) {
    this.setData({
      gameDay: data.day,
      gameWeather: this.getWeatherName(data.weather),
      gameWeatherIcon: this.getWeatherIcon(data.weather)
    });
  },

  /**
   * 更新季节显示
   */
  updateSeasonDisplay(data) {
    this.setData({
      gameSeason: data.seasonName
    });
  },

  /**
   * 获取天气名称
   */
  getWeatherName(weather) {
    const names = {
      sunny: '晴天',
      cloudy: '多云',
      rainy: '雨天',
      stormy: '雷雨',
      snowy: '下雪'
    };
    return names[weather] || '晴天';
  },

  /**
   * 获取天气图标
   */
  getWeatherIcon(weather) {
    const icons = {
      sunny: '☀️',
      cloudy: '☁️',
      rainy: '🌧️',
      stormy: '⛈️',
      snowy: '❄️'
    };
    return icons[weather] || '☀️';
  },

  /**
   * 选择工具
   */
  selectTool(e) {
    const toolId = e.currentTarget.dataset.tool;
    this.setData({ currentTool: toolId });
    
    wx.vibrateShort(); // 触觉反馈
  },

  /**
   * 显示背包
   */
  showInventory() {
    this.setData({ showInventory: true });
  },

  /**
   * 隐藏背包
   */
  hideInventory() {
    this.setData({ showInventory: false });
  },

  /**
   * 显示商店
   */
  showShop() {
    this.setData({ showShop: true });
  },

  /**
   * 隐藏商店
   */
  hideShop() {
    this.setData({ showShop: false });
  },

  /**
   * 显示村民列表
   */
  showVillagers() {
    this.setData({ showVillagers: true });
  },

  /**
   * 隐藏村民列表
   */
  hideVillagers() {
    this.setData({ showVillagers: false });
  },

  /**
   * 处理画布触摸
   */
  handleCanvasTouch(e) {
    const touch = e.touches[0];
    const x = touch.x;
    const y = touch.y;
    
    // 根据当前工具执行操作
    switch (this.data.currentTool) {
      case 'hoe':
        this.handleHoeAction(x, y);
        break;
      case 'watering_can':
        this.handleWaterAction(x, y);
        break;
      case 'axe':
        this.handleAxeAction(x, y);
        break;
      case 'pickaxe':
        this.handlePickaxeAction(x, y);
        break;
      case 'fishing_rod':
        this.handleFishingAction(x, y);
        break;
    }
  },

  /**
   * 处理锄头动作
   */
  handleHoeAction(x, y) {
    // 检查是否在农田区域
    if (this.isInFarmArea(x, y)) {
      // 消耗体力
      if (this.data.playerEnergy >= 2) {
        this.setData({
          playerEnergy: this.data.playerEnergy - 2
        });
        
        wx.showToast({
          title: '翻地成功',
          icon: 'success'
        });
      } else {
        wx.showToast({
          title: '体力不足',
          icon: 'none'
        });
      }
    }
  },

  /**
   * 处理浇水动作
   */
  handleWaterAction(x, y) {
    if (this.isInFarmArea(x, y)) {
      if (this.data.playerEnergy >= 1) {
        this.setData({
          playerEnergy: this.data.playerEnergy - 1
        });
        
        wx.showToast({
          title: '浇水成功',
          icon: 'success'
        });
      } else {
        wx.showToast({
          title: '体力不足',
          icon: 'none'
        });
      }
    }
  },

  /**
   * 处理斧头动作
   */
  handleAxeAction(x, y) {
    wx.showToast({
      title: '使用斧头',
      icon: 'success'
    });
  },

  /**
   * 处理镐子动作
   */
  handlePickaxeAction(x, y) {
    wx.showToast({
      title: '使用镐子',
      icon: 'success'
    });
  },

  /**
   * 处理钓鱼动作
   */
  handleFishingAction(x, y) {
    wx.showToast({
      title: '开始钓鱼',
      icon: 'success'
    });
  },

  /**
   * 检查是否在农田区域
   */
  isInFarmArea(x, y) {
    const startX = 50;
    const startY = 100;
    const endX = startX + 15 * 32;
    const endY = startY + 10 * 32;
    
    return x >= startX && x <= endX && y >= startY && y <= endY;
  },

  /**
   * 保存游戏
   */
  saveGame() {
    const app = getApp();
    app.saveGameData();
    
    wx.showToast({
      title: '游戏已保存',
      icon: 'success'
    });
  },

  /**
   * 加载游戏
   */
  loadGame() {
    const app = getApp();
    app.initGameData();
    
    wx.showToast({
      title: '游戏已加载',
      icon: 'success'
    });
  },

  /**
   * 跳转到背包页面
   */
  goToInventory() {
    wx.switchTab({
      url: '/pages/inventory/inventory'
    });
  },

  /**
   * 跳转到社交页面
   */
  goToSocial() {
    wx.switchTab({
      url: '/pages/social/social'
    });
  },

  /**
   * 跳转到设置页面
   */
  goToSettings() {
    wx.switchTab({
      url: '/pages/settings/settings'
    });
  }
});