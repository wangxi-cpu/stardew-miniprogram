/**
 * 星露农场 - 主页
 */

Page({
  data: {
    // 游戏状态
    hasSaveData: false,
    playerName: '农场主',
    farmName: '星露农场',
    gameVersion: '1.0.0',
    
    // 菜单选项
    menuItems: [
      { id: 'new_game', name: '新游戏', icon: '/assets/images/icons/new.png', description: '开始新的农场生活' },
      { id: 'continue', name: '继续游戏', icon: '/assets/images/icons/continue.png', description: '继续之前的存档' },
      { id: 'settings', name: '设置', icon: '/assets/images/icons/settings.png', description: '游戏设置' },
      { id: 'about', name: '关于', icon: '/assets/images/icons/about.png', description: '游戏信息' }
    ],
    
    // 动画状态
    showTitle: true,
    titleAnimation: ''
  },

  onLoad() {
    console.log('Index page loaded');
    this.checkSaveData();
    this.startTitleAnimation();
  },

  onShow() {
    console.log('Index page shown');
  },

  /**
   * 检查存档数据
   */
  checkSaveData() {
    const playerData = wx.getStorageSync('playerData');
    const farmData = wx.getStorageSync('farmData');
    
    this.setData({
      hasSaveData: !!(playerData && farmData)
    });
  },

  /**
   * 开始标题动画
   */
  startTitleAnimation() {
    // 创建简单的标题动画
    this.setData({
      titleAnimation: 'fadeIn'
    });
    
    // 循环动画
    setInterval(() => {
      this.setData({
        showTitle: !this.data.showTitle
      });
    }, 2000);
  },

  /**
   * 处理菜单点击
   */
  handleMenuTap(e) {
    const itemId = e.currentTarget.dataset.id;
    
    switch (itemId) {
      case 'new_game':
        this.startNewGame();
        break;
      case 'continue':
        this.continueGame();
        break;
      case 'settings':
        this.goToSettings();
        break;
      case 'about':
        this.showAbout();
        break;
    }
  },

  /**
   * 开始新游戏
   */
  startNewGame() {
    wx.showModal({
      title: '开始新游戏',
      content: '确定要开始新游戏吗？这会覆盖现有存档。',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          // 清除存档数据
          wx.removeStorageSync('playerData');
          wx.removeStorageSync('farmData');
          
          // 跳转到游戏页面
          wx.switchTab({
            url: '/pages/game/game'
          });
        }
      }
    });
  },

  /**
   * 继续游戏
   */
  continueGame() {
    if (this.data.hasSaveData) {
      wx.switchTab({
        url: '/pages/game/game'
      });
    } else {
      wx.showToast({
        title: '没有找到存档',
        icon: 'none'
      });
    }
  },

  /**
   * 跳转到设置页面
   */
  goToSettings() {
    wx.switchTab({
      url: '/pages/settings/settings'
    });
  },

  /**
   * 显示关于信息
   */
  showAbout() {
    wx.showModal({
      title: '关于星露农场',
      content: `版本: ${this.data.gameVersion}\n\n一款像素风格的农场经营游戏\n\n灵感来源于星露谷物语`,
      showCancel: false,
      confirmText: '确定'
    });
  },

  /**
   * 输入玩家名称
   */
  inputPlayerName() {
    wx.showModal({
      title: '输入名称',
      content: '请输入你的农场主名称',
      editable: true,
      placeholderText: '农场主',
      success: (res) => {
        if (res.confirm && res.content) {
          this.setData({
            playerName: res.content
          });
          
          // 保存到全局数据
          const app = getApp();
          app.globalData.player.name = res.content;
        }
      }
    });
  },

  /**
   * 输入农场名称
   */
  inputFarmName() {
    wx.showModal({
      title: '输入名称',
      content: '请输入你的农场名称',
      editable: true,
      placeholderText: '星露农场',
      success: (res) => {
        if (res.confirm && res.content) {
          this.setData({
            farmName: res.content
          });
        }
      }
    });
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