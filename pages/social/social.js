/**
 * 星露农场 - 社交页面
 */

Page({
  data: {
    // 村民数据
    villagers: [
      {
        id: 'abigail',
        name: '阿比盖尔',
        avatar: '/assets/images/villagers/abigail.png',
        hearts: 0,
        maxHearts: 10,
        location: '皮埃尔的杂货店',
        likedGifts: ['南瓜', '紫水晶', '巧克力蛋糕'],
        dislikedGifts: ['粘土', '石头'],
        description: '皮埃尔和卡罗琳的女儿，喜欢冒险和探索'
      },
      {
        id: 'sebastian',
        name: '塞巴斯蒂安',
        avatar: '/assets/images/villagers/sebastian.png',
        hearts: 0,
        maxHearts: 10,
        location: '罗宾的木匠店',
        likedGifts: ['南瓜汤', '虚空蛋', '青蛙'],
        dislikedGifts: ['粘土', '石头'],
        description: '罗宾的儿子，程序员，喜欢独处'
      },
      {
        id: 'maru',
        name: '玛鲁',
        avatar: '/assets/images/villagers/maru.png',
        hearts: 0,
        maxHearts: 10,
        location: '山上的医院',
        likedGifts: ['钻石', '金锭', '草莓'],
        dislikedGifts: ['粘土', '石头'],
        description: '哈维的助手，发明家，聪明伶俐'
      },
      {
        id: 'penny',
        name: '潘妮',
        avatar: '/assets/images/villagers/penny.png',
        hearts: 0,
        maxHearts: 10,
        location: '河边的拖车',
        likedGifts: ['钻石', '翡翠', '罂粟'],
        dislikedGifts: ['粘土', '石头'],
        description: '潘姆的女儿，温柔善良，喜欢读书'
      },
      {
        id: 'leah',
        name: '莉亚',
        avatar: '/assets/images/villagers/leah.png',
        hearts: 0,
        maxHearts: 10,
        location: '莉亚的小屋',
        likedGifts: ['沙拉', '蔬菜杂烩酒', '山羊奶酪'],
        dislikedGifts: ['粘土', '石头'],
        description: '艺术家，住在森林里的小屋'
      },
      {
        id: 'haley',
        name: '海莉',
        avatar: '/assets/images/villagers/haley.png',
        hearts: 0,
        maxHearts: 10,
        location: '镇中心',
        likedGifts: ['向日葵', '椰子', '水果沙拉'],
        dislikedGifts: ['粘土', '石头'],
        description: '时尚摄影师，喜欢拍照和购物'
      },
      {
        id: 'alex',
        name: '亚历克斯',
        avatar: '/assets/images/villagers/alex.png',
        hearts: 0,
        maxHearts: 10,
        location: '河边的狗窝',
        likedGifts: ['完美早餐', '鲑鱼晚餐', '鸡蛋'],
        dislikedGifts: ['粘土', '石头'],
        description: '运动员，梦想成为职业运动员'
      },
      {
        id: 'elliott',
        name: '艾利欧特',
        avatar: '/assets/images/villagers/elliott.png',
        hearts: 0,
        maxHearts: 10,
        location: '海边的小屋',
        likedGifts: ['石榴', '鸭毛', '龙虾'],
        dislikedGifts: ['粘土', '石头'],
        description: '作家，住在海边的小屋'
      },
      {
        id: 'harvey',
        name: '哈维',
        avatar: '/assets/images/villagers/harvey.png',
        hearts: 0,
        maxHearts: 10,
        location: '山上的医院',
        likedGifts: ['咖啡', '松露油', '腌菜'],
        dislikedGifts: ['粘土', '石头'],
        description: '小镇医生，温和有礼'
      },
      {
        id: 'sam',
        name: '山姆',
        avatar: '/assets/images/villagers/sam.png',
        hearts: 0,
        maxHearts: 10,
        location: '镇中心',
        likedGifts: ['披萨', '仙人掌果', '枫糖棒'],
        dislikedGifts: ['粘土', '石头'],
        description: '音乐家，喜欢弹吉他'
      },
      {
        id: 'shane',
        name: '谢恩',
        avatar: '/assets/images/villagers/shane.png',
        hearts: 0,
        maxHearts: 10,
        location: '玛妮的牧场',
        likedGifts: ['啤酒', '辣椒', '披萨'],
        dislikedGifts: ['粘土', '石头'],
        description: '牧场工人，喜欢喝酒'
      },
      {
        id: 'emily',
        name: '艾米丽',
        avatar: '/assets/images/villagers/emily.png',
        hearts: 0,
        maxHearts: 10,
        location: '星之果实餐吧',
        likedGifts: ['翡翠', '布料', '毛料'],
        dislikedGifts: ['粘土', '石头'],
        description: '裁缝，喜欢缝纫和冥想'
      }
    ],
    
    // 当前选中村民
    selectedVillager: null,
    showVillagerDetail: false,
    
    // 送礼相关
    showGiftPanel: false,
    giftInventory: []
  },

  onLoad() {
    console.log('Social page loaded');
    this.loadVillagerData();
  },

  onShow() {
    console.log('Social page shown');
    this.loadVillagerData();
  },

  /**
   * 加载村民数据
   */
  loadVillagerData() {
    const app = getApp();
    const savedVillagers = app.globalData.villagers;
    
    if (savedVillagers && savedVillagers.length > 0) {
      this.setData({
        villagers: savedVillagers
      });
    }
    
    // 加载背包中的礼物
    this.loadGiftInventory();
  },

  /**
   * 加载礼物背包
   */
  loadGiftInventory() {
    const app = getApp();
    const player = app.getPlayer();
    
    // 过滤出可以送礼的物品
    const gifts = player.inventory.filter(item => {
      return item && item.type !== 'tool';
    });
    
    this.setData({
      giftInventory: gifts
    });
  },

  /**
   * 选择村民
   */
  selectVillager(e) {
    const villagerId = e.currentTarget.dataset.id;
    const villager = this.data.villagers.find(v => v.id === villagerId);
    
    if (villager) {
      this.setData({
        selectedVillager: villager,
        showVillagerDetail: true
      });
    }
  },

  /**
   * 关闭村民详情
   */
  closeVillagerDetail() {
    this.setData({
      showVillagerDetail: false,
      selectedVillager: null
    });
  },

  /**
   * 显示送礼面板
   */
  showGiftPanel() {
    this.setData({
      showGiftPanel: true
    });
  },

  /**
   * 隐藏送礼面板
   */
  hideGiftPanel() {
    this.setData({
      showGiftPanel: false
    });
  },

  /**
   * 选择礼物
   */
  selectGift(e) {
    const giftId = e.currentTarget.dataset.id;
    const gift = this.data.giftInventory.find(item => item.id === giftId);
    
    if (gift) {
      this.giveGift(gift);
    }
  },

  /**
   * 送礼
   */
  giveGift(gift) {
    const { selectedVillager } = this.data;
    
    if (!selectedVillager) return;
    
    const app = getApp();
    
    // 检查是否喜欢
    const isLiked = selectedVillager.likedGifts.includes(gift.name);
    const isDisliked = selectedVillager.dislikedGifts.includes(gift.name);
    
    let heartChange = 0;
    let message = '';
    
    if (isLiked) {
      heartChange = 2;
      message = `${selectedVillager.name}非常喜欢这个礼物！`;
    } else if (isDisliked) {
      heartChange = -1;
      message = `${selectedVillager.name}不喜欢这个礼物...`;
    } else {
      heartChange = 0.5;
      message = `${selectedVillager.name}收到了礼物。`;
    }
    
    // 更新好感度
    const villagerIndex = this.data.villagers.findIndex(v => v.id === selectedVillager.id);
    if (villagerIndex > -1) {
      const villagers = [...this.data.villagers];
      villagers[villagerIndex].hearts = Math.max(0, 
        Math.min(villagers[villagerIndex].maxHearts, 
          villagers[villagerIndex].hearts + heartChange));
      
      this.setData({
        villagers: villagers,
        selectedVillager: villagers[villagerIndex]
      });
      
      // 保存到全局数据
      app.globalData.villagers = villagers;
    }
    
    // 移除礼物
    app.removeItem(gift.id, 1);
    
    // 刷新礼物背包
    this.loadGiftInventory();
    
    // 隐藏送礼面板
    this.hideGiftPanel();
    
    // 显示消息
    wx.showToast({
      title: message,
      icon: 'none'
    });
    
    // 检查是否解锁新事件
    this.checkVillagerEvent(selectedVillager);
  },

  /**
   * 检查村民事件
   */
  checkVillagerEvent(villager) {
    const heartEvents = [
      { hearts: 2, event: '初次相遇' },
      { hearts: 4, event: '成为朋友' },
      { hearts: 6, event: '特殊事件' },
      { hearts: 8, event: '深入了解' },
      { hearts: 10, event: '可求婚' }
    ];
    
    const currentHearts = Math.floor(villager.hearts);
    const event = heartEvents.find(e => e.hearts === currentHearts);
    
    if (event) {
      wx.showModal({
        title: '解锁新事件',
        content: `与${villager.name}的好感度达到${event.hearts}心，解锁了"${event.event}"事件！`,
        showCancel: false,
        confirmText: '太好了'
      });
    }
  },

  /**
   * 与村民对话
   */
  talkToVillager() {
    const { selectedVillager } = this.data;
    
    if (!selectedVillager) return;
    
    // 根据好感度显示不同对话
    const dialogs = this.getVillagerDialog(selectedVillager);
    const dialog = dialogs[Math.floor(Math.random() * dialogs.length)];
    
    wx.showModal({
      title: selectedVillager.name,
      content: dialog,
      showCancel: false,
      confirmText: '好的'
    });
  },

  /**
   * 获取村民对话
   */
  getVillagerDialog(villager) {
    const hearts = Math.floor(villager.hearts);
    
    if (hearts < 2) {
      return [
        '你好...我们还不太熟。',
        '嗯...有什么事吗？',
        '哦，是你啊。'
      ];
    } else if (hearts < 4) {
      return [
        '嗨！今天过得怎么样？',
        '很高兴见到你！',
        '最近有什么新鲜事吗？'
      ];
    } else if (hearts < 6) {
      return [
        '你来了！我正好想找你聊天。',
        '今天天气真好，适合出去走走。',
        '我最近在想一些有趣的事情...'
      ];
    } else if (hearts < 8) {
      return [
        '你对我来说很特别。',
        '每次见到你都很开心。',
        '我希望能更多地了解你。'
      ];
    } else {
      return [
        '你是我最好的朋友！',
        '我无法想象没有你的生活。',
        '你愿意和我一起度过更多时光吗？'
      ];
    }
  },

  /**
   * 查看村民喜好
   */
  showVillagerPreferences() {
    const { selectedVillager } = this.data;
    
    if (!selectedVillager) return;
    
    wx.showModal({
      title: `${selectedVillager.name}的喜好`,
      content: `喜欢的礼物: ${selectedVillager.likedGifts.join(', ')}\n\n不喜欢的礼物: ${selectedVillager.dislikedGifts.join(', ')}`,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  /**
   * 获取好感度心形图标
   */
  getHeartsArray(maxHearts) {
    return Array.from({ length: maxHearts }, (_, i) => i);
  },

  /**
   * 检查心是否填满
   */
  isHeartFilled(hearts, index) {
    return index < Math.floor(hearts);
  },

  /**
   * 检查心是否半满
   */
  isHeartHalf(hearts, index) {
    return index === Math.floor(hearts) && hearts % 1 !== 0;
  }
});