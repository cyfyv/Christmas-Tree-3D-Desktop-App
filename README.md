# 🎄 Christmas Tree 3D Desktop App

一个基于 React + Three.js + Electron 的高颜值 3D 互动圣诞树桌面应用。
支持手势控制、自定义照片装饰，并采用了次时代粒子特效渲染。

![Project Preview](public/vite.svg)

> ℹ️ **致谢与源码来源**
> 
> 本项目核心 3D 视觉效果与交互逻辑基于开源项目 **[moleculemmeng020425/christmas-tree](https://github.com/moleculemmeng020425/christmas-tree)** 开发。
>
> 在此基础上，我们进行了深度的 **桌面端重构与增强**，使其成为一个功能完整的原生应用。

## 🚀 核心增强功能 (Key Enhancements)

相较于原版 Web 项目，本桌面版包含以下重大改进：

1.  **🖥️ 桌面客户端化 (Electron)**
    *   从纯网页迁移为 Electron 桌面应用。
    *   支持构建 **Windows (.exe)** 和 **macOS (.dmg)** 安装包。
    *   解决了文件协议 (`file://`) 下的资源加载与路径兼容性问题。

2.  **📷 动态照片管理系统**
    *   **新增 GUI 面板**：点击右下角 `📷 PHOTOS` 按钮即可打开管理界面。
    *   **一键替换**：支持直接从本地上传 JPG/PNG 图片，替换树上的“拍立得”照片。
    *   **持久化存储**：替换后的照片会保存到本地应用数据目录，重启后依然存在。
    *   **实时预览**：修改后 3D 场景即时刷新，无需重启应用。

3.  **🤖 AI 模型离线化**
    *   原版依赖 Google CDN 加载 MediaPipe 模型，国内网络环境下易失败。
    *   本项目已将所有 AI 模型（Task, WASM）**内置到本地**，彻底摆脱网络依赖，实现 **完全离线可用**。

4.  **🔧 性能与兼容性优化**
    *   针对桌面环境优化了粒子数量配置。
    *   修复了 Electron 打包后 WebGL 与 fs 模块的路径解析问题。

---

## ✨ 原版核心特性

*   **🎨 极致视觉体验**：拥有 15,000+ 粒子组成的树叶、体积光照、Bloom 辉光效果。
*   **🖐️ AI 手势控制**：
    *   **张开手掌 (Open Palm)**：圣诞树粒子离散 (Chaos Mode)。
    *   **握拳 (Closed Fist)**：圣诞树粒子聚拢成型 (Formed Mode)。
    *   **手势移动**：控制圣诞树旋转速度。

## 🛠️ 技术栈

*   **Core**: React 18 + Vite
*   **3D**: Three.js + React Three Fiber + Drei
*   **Desktop**: Electron + electron-builder + Node.js (fs/path)
*   **AI**: MediaPipe Tasks Vision (Local)

## 🚀 开发与构建

### 环境要求
*   Node.js >= 16

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 打包构建
生成可执行文件（产物位于 `release/` 目录）：

```bash
# Windows 安装包
npm run build:win

# macOS 安装镜像
npm run build:mac
```

## 📂 目录结构说明

```
├── electron/          # [新增] Electron 主进程代码 (IPC, 文件操作)
├── public/
│   ├── models/       # [新增] 本地化 AI 模型文件
│   └── photos/       # 默认照片素材
├── src/
│   ├── App.tsx       # [修改] 增加了 PhotoManager 组件和路径适配逻辑
│   └── ...
└── release/           # 打包产物
```

## 🤝 贡献

感谢原作者 [moleculemmeng020425](https://github.com/moleculemmeng020425) 提供的精彩 3D 实现。
欢迎提交 Issue 或 Pull Request 改进桌面端体验！

## 📄 许可证

MIT License
