/**
 * 种植系统模块
 * 管理游戏中的种植操作和作物管理
 */

class PlantingSystem {
  constructor() {
    this.engine = null;
    
    // 种植配置
    this.config = {
      gridSize: 32,
      mapWidth: 30,
      mapHeight: 20
    };
    
    // 作物定义
    this.crops = {
      parsnip: {
        id: 'parsnip',
        name: '防风草',
        seedId: 'parsnip_seeds',
        seedName: '防风草种子',
        seedCost: 20,
        sellPrice: 35,
        growthTime: 4,
        seasons: ['spring'],
        waterNeeds: 1,
        description: '春季基础作物'
      },
      potato: {
        id: 'potato',
        name: '土豆',
        seedId: 'potato_seeds',
        seedName: '土豆种子',
        seedCost: 50,
        sellPrice: 80,
        growthTime: 6,
        seasons: ['spring'],
        waterNeeds: 1,
        description: '春季高产作物'
      },
      strawberry: {
        id: 'strawberry',
        name: '草莓',
        seedId: 'strawberry_seeds',
        seedName: '草莓种子',
        seedCost: 100,
        sellPrice: 120,
        growthTime: 8,
        seasons: ['spring'],
        waterNeeds: 1,
        description: '春季稀有作物'
      },
      tomato: {
        id: 'tomato',
        name: '番茄',
        seedId: 'tomato_seeds',
        seedName: '番茄种子',
        seedCost: 50,
        sellPrice: 60,
        growthTime: 11,
        seasons: ['summer'],
        waterNeeds: 1,
        description: '夏季基础作物'
      },
      blueberry: {
        id: 'blueberry',
        name: '蓝莓',
        seedId: 'blueberry_seeds',
        seedName: '蓝莓种子',
        seedCost: 80,
        sellPrice: 50,
        growthTime: 13,
        seasons: ['summer'],
        waterNeeds: 1,
        description: '夏季高产作物'
      },
      melon: {
        id: 'melon',
        name: '西瓜',
        seedId: 'melon_seeds',
        seedName: '西瓜种子',
        seedCost: 200,
        sellPrice: 250,
        growthTime: 12,
        seasons: ['summer'],
        waterNeeds: 2,
        description: '夏季稀有作物'
      },
      pumpkin: {
        id: 'pumpkin',
        name: '南瓜',
        seedId: 'pumpkin_seeds',
        seedName: '南瓜种子',
        seedCost: 100,
        sellPrice: 320,
        growthTime: 13,
        seasons: ['autumn'],
        waterNeeds: 1,
        description: '秋季高价值作物'
      },
      cranberry: {
        id: 'cranberry',
        name: '蔓越莓',
        seedId: 'cranberry_seeds',
        seedName: '蔓越莓种子',
        seedCost: 240,
        sellPrice: 75,
        growthTime: 7,
        seasons: ['autumn'],
        waterNeeds: 1,
        description: '秋季高产作物'
      },
      grape: {
        id: 'grape',
        name: '葡萄',
        seedId: 'grape_seeds',
        seedName: '葡萄种子',
        seedCost: 60,
        sellPrice: 80,
        growthTime: 10,
        seasons: ['autumn'],
        waterNeeds: 1,
        description: '秋季基础作物'
      }
    };
    
    // 种子定义
    this.seeds = {
      parsnip_seeds: { id: 'parsnip_seeds', name: '防风草种子', cost: 20, cropId: 'parsnip' },
      potato_seeds: { id: 'potato_seeds', name: '土豆种子', cost: 50, cropId: 'potato' },
      strawberry_seeds: { id: 'strawberry_seeds', name: '草莓种子', cost: 100, cropId: 'strawberry' },
      tomato_seeds: { id: 'tomato_seeds', name: '番茄种子', cost: 50, cropId: 'tomato' },
      blueberry_seeds: { id: 'blueberry_seeds', name: '蓝莓种子', cost: 80, cropId: 'blueberry' },
      melon_seeds: { id: 'melon_seeds', name: '西瓜种子', cost: 200, cropId: 'melon' },
      pumpkin_seeds: { id: 'pumpkin_seeds', name: '南瓜种子', cost: 100, cropId: 'pumpkin' },
      cranberry_seeds: { id: 'cranberry_seeds', name: '蔓越莓种子', cost: 240, cropId: 'cranberry' },
      grape_seeds: { id: 'grape_seeds', name: '葡萄种子', cost: 60, cropId: 'grape' }
    };
    
    // 作物状态
    this.cropStates = ['seed', 'sprout', 'growing', 'mature'];
  }
  
  /**
   * 初始化种植系统
   */
  init(engine) {
    this.engine = engine;
    
    // 监听日期变化事件
    engine.on('dayChanged', (data) => {
      this.onDayChanged(data);
    });
    
    console.log('Planting system initialized');
  }
  
  /**
   * 日期变化处理
   */
  onDayChanged(data) {
    // 更新所有作物
    this.updateCrops(data);
  }
  
  /**
   * 更新作物
   */
  updateCrops(data) {
    const farm = this.engine.getGameState().farm;
    if (!farm || !farm.tiles) return;
    
    farm.tiles.forEach(tile => {
      if (tile.crop) {
        this.updateCrop(tile.crop, data);
      }
    });
  }
  
  /**
   * 更新单个作物
   */
  updateCrop(crop, data) {
    // 检查季节
    const cropData = this.crops[crop.type];
    if (!cropData) return;
    
    // 冬季作物会死亡
    if (data.season === 'winter' && !cropData.seasons.includes('winter')) {
      crop.dead = true;
      return;
    }
    
    // 浇水检查
    if (crop.watered) {
      crop.growthProgress++;
      crop.watered = false;
    }
    
    // 检查是否成熟
    if (crop.growthProgress >= cropData.growthTime) {
      crop.state = 'mature';
      crop.quality = this.calculateQuality();
    }
  }
  
  /**
   * 计算作物品质
   */
  calculateQuality() {
    const random = Math.random();
    if (random < 0.01) return 'iridium'; // 1% 铱星
    if (random < 0.05) return 'gold';    // 5% 金星
    if (random < 0.20) return 'silver';  // 20% 银星
    return 'normal';                       // 74% 普通
  }
  
  /**
   * 翻地
   */
  tillSoil(tile) {
    if (tile.type === 'grass' || tile.type === 'dirt') {
      tile.type = 'tilled';
      tile.state = 'empty';
      return true;
    }
    return false;
  }
  
  /**
   * 种植作物
   */
  plantCrop(tile, seedId) {
    if (tile.type !== 'tilled' || tile.crop) {
      return false;
    }
    
    const seed = this.seeds[seedId];
    if (!seed) return false;
    
    const cropData = this.crops[seed.cropId];
    if (!cropData) return false;
    
    // 检查季节
    const currentSeason = this.engine.getGameState().season;
    if (!cropData.seasons.includes(currentSeason)) {
      return false;
    }
    
    // 创建作物
    tile.crop = {
      type: seed.cropId,
      state: 'seed',
      growthProgress: 0,
      watered: false,
      fertilized: false,
      quality: 'normal',
      dead: false
    };
    
    return true;
  }
  
  /**
   * 浇水
   */
  waterCrop(tile) {
    if (!tile.crop || tile.crop.dead) {
      return false;
    }
    
    tile.crop.watered = true;
    return true;
  }
  
  /**
   * 收获作物
   */
  harvestCrop(tile) {
    if (!tile.crop || tile.crop.state !== 'mature') {
      return null;
    }
    
    const cropData = this.crops[tile.crop.type];
    if (!cropData) return null;
    
    // 计算售价
    let price = cropData.sellPrice;
    switch (tile.crop.quality) {
      case 'iridium': price *= 2; break;
      case 'gold': price *= 1.5; break;
      case 'silver': price *= 1.25; break;
    }
    
    // 清除作物
    const harvestedCrop = {
      id: cropData.id,
      name: cropData.name,
      quality: tile.crop.quality,
      sellPrice: Math.floor(price)
    };
    
    tile.crop = null;
    tile.type = 'tilled';
    
    return harvestedCrop;
  }
  
  /**
   * 获取作物信息
   */
  getCropInfo(cropType) {
    return this.crops[cropType];
  }
  
  /**
   * 获取种子信息
   */
  getSeedInfo(seedId) {
    return this.seeds[seedId];
  }
  
  /**
   * 获取作物生长进度
   */
  getCropProgress(crop) {
    if (!crop) return 0;
    const cropData = this.crops[crop.type];
    if (!cropData) return 0;
    return Math.min(1, crop.growthProgress / cropData.growthTime);
  }
  
  /**
   * 获取作物状态图标
   */
  getCropStateIcon(crop) {
    if (!crop) return '';
    if (crop.dead) return '💀';
    
    const progress = this.getCropProgress(crop);
    if (progress < 0.25) return '🌱';
    if (progress < 0.5) return '🌿';
    if (progress < 0.75) return '🌾';
    return '✨';
  }
  
  /**
   * 检查是否可以种植
   */
  canPlant(tile, seedId) {
    if (tile.type !== 'tilled' || tile.crop) {
      return false;
    }
    
    const seed = this.seeds[seedId];
    if (!seed) return false;
    
    const cropData = this.crops[seed.cropId];
    if (!cropData) return false;
    
    const currentSeason = this.engine.getGameState().season;
    return cropData.seasons.includes(currentSeason);
  }
  
  /**
   * 获取当前季节可种植的作物
   */
  getSeasonCrops(season) {
    return Object.values(this.crops).filter(crop => crop.seasons.includes(season));
  }
  
  /**
   * 序列化种植系统数据
   */
  serialize() {
    return {
      crops: this.crops,
      seeds: this.seeds
    };
  }
  
  /**
   * 反序列化种植系统数据
   */
  deserialize(data) {
    // 种植系统数据是静态的，不需要反序列化
  }
}

module.exports = PlantingSystem;