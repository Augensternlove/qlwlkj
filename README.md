

# Augenstern 项目文档

## 项目简介
Augenstern 是一个专注于信息真实性识别与传播的互动式网页应用项目。通过多种场景和模块的设计，它旨在帮助用户学习和掌握谣言识别技巧，提高信息判断能力。

## 功能模块
- **互动场景**：包含多个场景（intro-scene, types-scene, case-scene, identify-scene, quiz-scene, action-scene），提供多样化的交互体验。
- **侧边栏功能**：支持在不同场景中显示统计信息、导航菜单以及游戏相关内容。
- **分享功能**：通过 share-btn 和 share-overlay 实现社交平台的信息分享功能。
- **用户统计信息展示**：包含谣言识别统计、问答结果统计等，用于展示用户的学习成果。

## 使用技术
- **HTML**：构建网页结构。
- **CSS**：样式设计，包含多种特效和动画（如 holographic-bg, neural-bg, energy-bg 等）。
- **JavaScript**：实现交互功能。

## 文件结构
- `index.html`：主要页面结构，包含多个场景和侧边栏。
- `piyao.css`：样式表文件，定义了所有场景和组件的视觉样式。
- `share-script.js`：负责分享功能的交互逻辑。
- `xyx.html`：游戏模块页面，包含游戏开始界面、规则说明、游戏结果展示等功能。

## 安装指南
1. 克隆仓库：
   ```bash
   git clone https://gitee.com/qlwlkj/Augenstern
   ```
2. 打开项目目录并运行：
   ```bash
   cd Augenstern
   open index.html in browser
   ```

## 使用说明
- 打开 `index.html` 进行学习和互动。
- 打开 `xyx.html` 进入游戏模式，测试信息识别能力。

## 贡献指南
欢迎提交 Pull Request，帮助优化样式、增加场景内容或改进交互体验。

## 版权信息
遵循项目默认的开源协议（请查看项目仓库以获取详细许可信息）。