


# jQuery-Taobao

基于 jQuery 的淘宝首页仿站项目

## 项目简介

这是一个使用 jQuery 3.7.1 开发的淘宝（Taobao）首页仿站项目，完整还原了淘宝商城首页的核心功能模块和视觉效果。项目采用原生 HTML/CSS/JavaScript 构建，CSS 使用 SCSS 预处理器进行开发。

## 技术栈

- **HTML5**: 语义化网页结构
- **CSS3**: 样式设计，包括 Flexbox 布局、动画效果
- **SCSS**: CSS 预处理器，便于样式管理和维护
- **jQuery 3.7.1**: JavaScript 库，用于 DOM 操作和交互处理
- **自定义 Swiper**: 纯原生 JavaScript 实现的轮播组件

## 核心功能模块

### 1. 顶部导航栏
- 全球购菜单入口
- 登录/注册入口
- 下拉菜单交互

### 2. 搜索区域
- 淘宝搜索框
- 热门搜索关键词
- 店铺类型选择器
- 搜索按钮

### 3. 轮播展示
- 品牌轮播展示
- 用户收藏推荐轮播
- 猜你喜欢商品轮播
- 支持前后翻页和分页指示器

### 4. 左侧分类导航
- 商品分类链接
- 热门分类推荐
- 图标字体展示

### 5. 用户信息区
- 用户头像展示
- 账号信息
- 购物车
- 我的收藏
- 购买进度追踪

### 6. 商品展示
- 猜你喜欢商品列表
- 商品图片和名称展示
- 加载更多功能

### 7. 底部工具栏
- 快捷操作按钮
- 返回顶部功能

## 项目结构

```
jquery-taobao/
├── css/
│   ├── font.css          # 字体图标样式
│   ├── main.min.css      # 主样式（压缩）
│   ├── main.scss        # 主样式源文件
│   ├── media.min.css    # 响应式样式（压缩）
│   ├── media.scss      # 响应式样式源文件
│   └── swiper.min.css   # 轮播组件样式
├── font/
│   ├── tb-font.woff     # 字体图标 (WOFF)
│   └── tb-font.woff2    # 字体图标 (WOFF2)
├── img/
│   └── [图片资源文件]
├── js/
│   ├── jquery3.7.1.min.js  # jQuery 库
│   ├── main.js            # 主逻辑脚本
│   └── swiper.js          # 轮播组件脚本
└── index.html            # 首页入口文件
```

## 使用方法

1. 克隆或下载项目到本地
2. 直接在浏览器中打开 `index.html` 文件即可预览效果

```bash
# 如果使用本地服务器（推荐）
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 开发说明

### CSS 开发
项目使用 SCSS 进行样式开发，如需修改样式：

```bash
# 安装依赖
npm install sass

# 监听 SCSS 文件变化
sass --watch css/main.scss:css/main.min.css --style compressed
sass --watch css/media.scss:css/media.min.css --style compressed
```

### JavaScript 开发
- `main.js`: 包含页面交互逻辑、事件绑定等
- `swiper.js`: 轮播组件的核心实现，支持自定义配置

## 浏览器兼容

- Chrome 最新版
- Firefox 最新版
- Safari 最新版
- Edge 最新版
- IE 11+ (部分动画效果可能不支持)

## 注意事项

1. 本项目仅供学习交流使用，请勿直接用于商业用途
2. 淘宝商标及相关权益归阿里巴巴集团所有
3. 项目中使用的图片资源均为占位图，实际使用请替换为合法资源

## 贡献

欢迎提交 Issue 和 Pull Request 来完善项目。

## 许可证

本项目仅供学习交流使用。