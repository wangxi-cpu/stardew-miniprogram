/**
 * 游戏引擎核心模块
 * 负责管理游戏主循环、实体和系统
 */

class GameEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.entities = [];
    this.systems = [];
    this.lastTime = 0;
    this.deltaTime = 0;
    this.isRunning = false;
    this.fps = 60;
    this.frameInterval = 1000 / this.fps;
    this.lastFrameTime = 0;
    
    // 输入状态
    this.input = {
      touch: { x: 0, y: 0, active: false },
      keys: {}
    };
    
    // 游戏状态
    this.gameState = {
      paused: false,
      time: 360, // 6:00 = 360分钟
      day: 1,
      season: 'spring',
      weather: 'sunny'
    };
    
    // 事件系统
    this.events = {};
    
    // 初始化输入系统
    this.initInput();
  }
  
  /**
   * 初始化输入系统
   */
  initInput() {
    // 触摸事件
    this.canvas.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      this.input.touch.x = touch.clientX;
      this.input.touch.y = touch.clientY;
      this.input.touch.active = true;
      this.emit('touchstart', { x: touch.clientX, y: touch.clientY });
    });
    
    this.canvas.addEventListener('touchmove', (e) => {
      const touch = e.touches[0];
      this.input.touch.x = touch.clientX;
      this.input.touch.y = touch.clientY;
      this.emit('touchmove', { x: touch.clientX, y: touch.clientY });
    });
    
    this.canvas.addEventListener('touchend', () => {
      this.input.touch.active = false;
      this.emit('touchend');
    });
  }
  
  /**
   * 注册事件监听器
   */
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }
  
  /**
   * 触发事件
   */
  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => callback(data));
    }
  }
  
  /**
   * 添加实体
   */
  addEntity(entity) {
    this.entities.push(entity);
    if (entity.init) {
      entity.init(this);
    }
    return entity;
  }
  
  /**
   * 移除实体
   */
  removeEntity(entity) {
    const index = this.entities.indexOf(entity);
    if (index > -1) {
      this.entities.splice(index, 1);
    }
  }
  
  /**
   * 添加系统
   */
  addSystem(system) {
    this.systems.push(system);
    if (system.init) {
      system.init(this);
    }
    return system;
  }
  
  /**
   * 移除系统
   */
  removeSystem(system) {
    const index = this.systems.indexOf(system);
    if (index > -1) {
      this.systems.splice(index, 1);
    }
  }
  
  /**
   * 开始游戏循环
   */
  start() {
    this.isRunning = true;
    this.lastTime = Date.now();
    this.gameLoop();
  }
  
  /**
   * 停止游戏循环
   */
  stop() {
    this.isRunning = false;
  }
  
  /**
   * 游戏主循环
   */
  gameLoop() {
    if (!this.isRunning) return;
    
    const currentTime = Date.now();
    this.deltaTime = currentTime - this.lastTime;
    
    // 控制帧率
    if (currentTime - this.lastFrameTime >= this.frameInterval) {
      this.update(this.deltaTime);
      this.render();
      this.lastFrameTime = currentTime;
    }
    
    this.lastTime = currentTime;
    
    // 使用requestAnimationFrame进行下一次循环
    requestAnimationFrame(() => this.gameLoop());
  }
  
  /**
   * 更新游戏状态
   */
  update(deltaTime) {
    if (this.gameState.paused) return;
    
    // 更新所有系统
    this.systems.forEach(system => {
      if (system.update) {
        system.update(deltaTime);
      }
    });
    
    // 更新所有实体
    this.entities.forEach(entity => {
      if (entity.update) {
        entity.update(deltaTime);
      }
    });
  }
  
  /**
   * 渲染游戏画面
   */
  render() {
    // 清空画布
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 渲染所有实体
    this.entities.forEach(entity => {
      if (entity.render) {
        entity.render(this.ctx);
      }
    });
    
    // 渲染所有系统（如果有渲染功能）
    this.systems.forEach(system => {
      if (system.render) {
        system.render(this.ctx);
      }
    });
  }
  
  /**
   * 获取游戏状态
   */
  getGameState() {
    return this.gameState;
  }
  
  /**
   * 更新游戏状态
   */
  updateGameState(updates) {
    Object.assign(this.gameState, updates);
    this.emit('gameStateUpdated', this.gameState);
  }
  
  /**
   * 暂停游戏
   */
  pause() {
    this.gameState.paused = true;
    this.emit('gamePaused');
  }
  
  /**
   * 恢复游戏
   */
  resume() {
    this.gameState.paused = false;
    this.emit('gameResumed');
  }
  
  /**
   * 切换暂停状态
   */
  togglePause() {
    this.gameState.paused = !this.gameState.paused;
    this.emit('gamePaused', this.gameState.paused);
  }
}

module.exports = GameEngine;