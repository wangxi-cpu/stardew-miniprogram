/**
 * 星露农场 - 设置页面
 */

Page({
  data: {
    // 游戏设置
    settings: {
      sound: true,
      music: true,
      vibration: true,
      autoSave: true,
      notifications: true
    },
    
    // 游戏统计
    stats: {
      playTime: 0,
      daysPlayed: 0,
      cropsHarvested: 0,
      earnings: 0,
      giftsGiven: 0,
      fishCaught: 0
    },
    
    // 设置项
    settingItems: [
      { id: 'sound', name: '音效', icon: '🔊', description: '游戏音效' },
      { id: 'music', name: '音乐', icon: '🎵', description: '背景音乐' },
      { id: 'vibration', name: '震动', icon: '📳', description: '触觉反馈' },
      { id: 'autoSave', name: '自动保存', icon: '💾', description: '自动保存游戏进度' },
      { id: 'notifications', name: '通知', icon: '🔔', description: '游戏通知提醒' }
    ],
    
    // 菜单项
    menuItems: [
      { id: 'save', name: '保存游戏', icon: '💾', description: '手动保存游戏进度' },
      { id: 'load', name: '加载游戏', icon: '📂', description: '加载之前保存的进度' },
      { id: 'reset', name: '重置游戏', icon: '🔄', description: '清除所有数据重新开始' },
      { id: 'help', name: '游戏帮助', icon: '❓', description: '查看游戏说明' },
      { id: 'about', name: '关于游戏', icon: 'ℹ️', description: '游戏信息和版本' },
      { id: 'feedback', name: '意见反馈', icon: '📧', description: '提交建议和问题' }
    ],
    
    // 版本信息
    version: '1.0.0',
    buildDate: '2026-05-20'
  },

  onLoad() {
    console.log('Settings page loaded');
    this.loadSettings();
    this.loadStats();
  },

  onShow() {
    console.log('Settings page shown');
  },

  /**
   * 加载设置
   */
  loadSettings() {
    const savedSettings = wx.getStorageSync('gameSettings');
    if (savedSettings) {
      this.setData({
        settings: savedSettings
      });
    }
  },

  /**
   * 保存设置
   */
  saveSettings() {
    wx.setStorageSync('gameSettings', this.data.settings);
  },

  /**
   * 加载统计
   */
  loadStats() {
    const app = getApp();
    const player = app.getPlayer();
    const farm = app.getFarm();
    
    this.setData({
      stats: {
        playTime: player.playTime || 0,
        daysPlayed: farm.day - 1,
        cropsHarvested: player.cropsHarvested || 0,
        earnings: player.totalEarnings || 0,
        giftsGiven: player.giftsGiven || 0,
        fishCaught: player.fishCaught || 0
      }
    });
  },

  /**
   * 切换设置
   */
  toggleSetting(e) {
    const settingId = e.currentTarget.dataset.id;
    const settings = { ...this.data.settings };
    settings[settingId] = !settings[settingId];
    
    this.setData({ settings });
    this.saveSettings();
    
    // 应用设置
    this.applySetting(settingId, settings[settingId]);
    
    wx.showToast({
      title: settings[settingId] ? '已开启' : '已关闭',
      icon: 'none'
    });
  },

  /**
   * 应用设置
   */
  applySetting(settingId, value) {
    switch (settingId) {
      case 'sound':
        // 控制音效
        break;
      case 'music':
        // 控制音乐
        break;
      case 'vibration':
        // 控制震动
        break;
      case 'autoSave':
        // 控制自动保存
        break;
      case 'notifications':
        // 控制通知
        break;
    }
  },

  /**
   * 处理菜单点击
   */
  handleMenuTap(e) {
    const menuId = e.currentTarget.dataset.id;
    
    switch (menuId) {
      case 'save':
        this.saveGame();
        break;
      case 'load':
        this.loadGame();
        break;
      case 'reset':
        this.resetGame();
        break;
      case 'help':
        this.showHelp();
        break;
      case 'about':
        this.showAbout();
        break;
      case 'feedback':
        this.showFeedback();
        break;
    }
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
    wx.showModal({
      title: '加载游戏',
      content: '确定要加载之前保存的进度吗？当前进度将被覆盖。',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          app.initGameData();
          
          wx.showToast({
            title: '游戏已加载',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 重置游戏
   */
  resetGame() {
    wx.showModal({
      title: '重置游戏',
      content: '确定要重置游戏吗？所有数据将被清除，此操作不可恢复！',
      confirmText: '确定重置',
      cancelText: '取消',
      confirmColor: '#e74c3c',
      success: (res) => {
        if (res.confirm) {
          // 清除所有数据
          wx.removeStorageSync('playerData');
          wx.removeStorageSync('farmData');
          wx.removeStorageSync('gameSettings');
          
          // 重新加载页面
          wx.reLaunch({
            url: '/pages/index/index'
          });
        }
      }
    });
  },

  /**
   * 显示帮助
   */
  showHelp() {
    wx.showModal({
      title: '游戏帮助',
      content: '【基础操作】\n- 点击土地进行翻地、种植、浇水\n- 选择工具执行不同操作\n- 每天记得给作物浇水\n\n【种植技巧】\n- 注意作物的种植季节\n- 浇水可以加速生长\n- 使用肥料提高品质\n\n【社交系统】\n- 送礼可以提升好感度\n- 每个村民有不同的喜好\n- 好感度提升解锁事件',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  /**
   * 显示关于
   */
  showAbout() {
    wx.showModal({
      title: '关于星露农场',
      content: `版本: ${this.data.version}\n构建日期: ${this.data.buildDate}\n\n一款像素风格的农场经营游戏\n灵感来源于星露谷物语\n\n感谢您的游玩！`,
      showCancel: false,
      confirmText: '确定'
    });
  },

  /**
   * 显示反馈
   */
  showFeedback() {
    wx.showModal({
      title: '意见反馈',
      content: '感谢您的反馈！\n\n您可以通过以下方式联系我们：\n- 邮箱: feedback@stardew-farm.com\n- 微信公众号: 星露农场\n\n我们会认真听取每一条建议！',
      showCancel: false,
      confirmText: '好的'
    });
  },

  /**
   * 格式化游戏时间
   */
  formatPlayTime(minutes) {
    if (minutes < 60) {
      return `${minutes}分钟`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}小时${mins}分钟`;
  },

  /**
   * 格式化金币
   */
  formatGold(amount) {
    if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}M`;
    }
    if (amount >= 1000) {
      return `${(amount / 1000).toFixed(1)}K`;
    }
    return amount.toString();
  },

  /**
   * 分享游戏
   */
  onShareAppMessage() {
    return {
      title: '星露农场 - 一款像素风格的农场经营游戏',
      path: '/pages/index/index',
      imageUrl: '/assets/images/share.png'
    };
  }
});