/**
 * 时间系统模块
 * 管理游戏内时间、日期和季节变化
 */

class TimeSystem {
  constructor() {
    this.engine = null;
    
    // 时间配置
    this.config = {
      dayLength: 1200,      // 一天的长度（秒）
      minutesPerSecond: 1,  // 每秒游戏内分钟数
      daysPerSeason: 28,    // 每个季节的天数
      seasonsPerYear: 4     // 每年的季节数
    };
    
    // 时间状态
    this.currentTime = 360;  // 6:00 = 360分钟
    this.currentDay = 1;
    this.currentSeason = 'spring';
    this.currentYear = 1;
    this.weather = 'sunny';
    
    // 季节列表
    this.seasons = ['spring', 'summer', 'autumn', 'winter'];
    this.seasonNames = {
      spring: '春季',
      summer: '夏季',
      autumn: '秋季',
      winter: '冬季'
    };
    
    // 天气类型
    this.weatherTypes = {
      sunny: { name: '晴天', icon: '☀️' },
      cloudy: { name: '多云', icon: '☁️' },
      rainy: { name: '雨天', icon: '🌧️' },
      stormy: { name: '雷雨', icon: '⛈️' },
      snowy: { name: '下雪', icon: '❄️' }
    };
    
    // 时间更新计时器
    this.timeTimer = 0;
  }
  
  /**
   * 初始化时间系统
   */
  init(engine) {
    this.engine = engine;
    console.log('Time system initialized');
  }
  
  /**
   * 更新时间系统
   */
  update(deltaTime) {
    // 更新时间
    this.timeTimer += deltaTime;
    
    if (this.timeTimer >= 1000) { // 每秒更新
      this.timeTimer = 0;
      this.advanceTime();
    }
  }
  
  /**
   * 推进时间
   */
  advanceTime() {
    this.currentTime += this.config.minutesPerSecond;
    
    // 检查是否进入新的一天
    if (this.currentTime >= 1440) { // 24:00 = 1440分钟
      this.advanceDay();
    }
    
    // 触发时间更新事件
    if (this.engine) {
      this.engine.emit('timeUpdated', {
        time: this.currentTime,
        timeString: this.getTimeString(),
        period: this.getTimePeriod()
      });
    }
  }
  
  /**
   * 推进一天
   */
  advanceDay() {
    this.currentTime = 360; // 重置为6:00
    this.currentDay++;
    
    // 检查季节变化
    if (this.currentDay > this.config.daysPerSeason) {
      this.advanceSeason();
    }
    
    // 随机天气
    this.generateWeather();
    
    // 触发日期变化事件
    if (this.engine) {
      this.engine.emit('dayChanged', {
        day: this.currentDay,
        season: this.currentSeason,
        year: this.currentYear,
        weather: this.weather
      });
    }
  }
  
  /**
   * 推进季节
   */
  advanceSeason() {
    const currentIndex = this.seasons.indexOf(this.currentSeason);
    const nextIndex = (currentIndex + 1) % this.seasons.length;
    
    this.currentSeason = this.seasons[nextIndex];
    this.currentDay = 1;
    
    // 检查年份变化
    if (nextIndex === 0) {
      this.currentYear++;
    }
    
    // 触发季节变化事件
    if (this.engine) {
      this.engine.emit('seasonChanged', {
        season: this.currentSeason,
        seasonName: this.seasonNames[this.currentSeason],
        year: this.currentYear
      });
    }
  }
  
  /**
   * 生成天气
   */
  generateWeather() {
    const weatherProbabilities = {
      spring: { sunny: 0.4, cloudy: 0.3, rainy: 0.25, stormy: 0.05 },
      summer: { sunny: 0.5, cloudy: 0.2, rainy: 0.2, stormy: 0.1 },
      autumn: { sunny: 0.3, cloudy: 0.35, rainy: 0.3, stormy: 0.05 },
      winter: { sunny: 0.2, cloudy: 0.3, rainy: 0.1, snowy: 0.4 }
    };
    
    const probabilities = weatherProbabilities[this.currentSeason];
    const random = Math.random();
    let cumulative = 0;
    
    for (const [weather, probability] of Object.entries(probabilities)) {
      cumulative += probability;
      if (random <= cumulative) {
        this.weather = weather;
        break;
      }
    }
  }
  
  /**
   * 获取时间字符串
   */
  getTimeString() {
    const hours = Math.floor(this.currentTime / 60);
    const minutes = this.currentTime % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }
  
  /**
   * 获取时间段
   */
  getTimePeriod() {
    if (this.currentTime < 360) return 'night';      // 0:00-6:00
    if (this.currentTime < 720) return 'morning';    // 6:00-12:00
    if (this.currentTime < 1080) return 'afternoon'; // 12:00-18:00
    if (this.currentTime < 1200) return 'evening';   // 18:00-20:00
    return 'night';                                   // 20:00-24:00
  }
  
  /**
   * 获取季节名称
   */
  getSeasonName() {
    return this.seasonNames[this.currentSeason];
  }
  
  /**
   * 获取天气信息
   */
  getWeatherInfo() {
    return this.weatherTypes[this.weather];
  }
  
  /**
   * 检查是否是白天
   */
  isDaytime() {
    return this.currentTime >= 360 && this.currentTime < 1200;
  }
  
  /**
   * 检查是否是夜晚
   */
  isNighttime() {
    return !this.isDaytime();
  }
  
  /**
   * 获取光照强度
   */
  getLightIntensity() {
    if (this.currentTime < 360) return 0.3;      // 夜晚
    if (this.currentTime < 720) return 0.7;      // 清晨
    if (this.currentTime < 1080) return 1.0;     // 白天
    if (this.currentTime < 1200) return 0.8;     // 傍晚
    return 0.5;                                   // 黄昏
  }
  
  /**
   * 格式化日期
   */
  getDateString() {
    return `${this.getSeasonName()} ${this.currentDay}日`;
  }
  
  /**
   * 格式化完整时间
   */
  getFullTimeString() {
    return `${this.getDateString()} ${this.getTimeString()}`;
  }
  
  /**
   * 跳转到指定时间
   */
  setTime(hours, minutes = 0) {
    this.currentTime = hours * 60 + minutes;
  }
  
  /**
   * 跳转到指定天数
   */
  setDay(day) {
    this.currentDay = day;
  }
  
  /**
   * 跳转到指定季节
   */
  setSeason(season) {
    if (this.seasons.includes(season)) {
      this.currentSeason = season;
    }
  }
  
  /**
   * 序列化时间数据
   */
  serialize() {
    return {
      currentTime: this.currentTime,
      currentDay: this.currentDay,
      currentSeason: this.currentSeason,
      currentYear: this.currentYear,
      weather: this.weather
    };
  }
  
  /**
   * 反序列化时间数据
   */
  deserialize(data) {
    this.currentTime = data.currentTime;
    this.currentDay = data.currentDay;
    this.currentSeason = data.currentSeason;
    this.currentYear = data.currentYear;
    this.weather = data.weather;
  }
  
  /**
   * 重置时间系统
   */
  reset() {
    this.currentTime = 360;
    this.currentDay = 1;
    this.currentSeason = 'spring';
    this.currentYear = 1;
    this.weather = 'sunny';
  }
}

module.exports = TimeSystem;