# 🎄 Christmas Tree 3D

一个基于 React + Three.js + Electron 的高颜值 3D 互动圣诞树桌面应用。
支持手势控制、自定义照片装饰，并采用了次时代粒子特效渲染。

![Project Preview](public/vite.svg) <!-- 建议替换为一张实际运行的截图 -->

## ✨ 功能亮点

*   **🎨 极致视觉体验**：拥有 15,000+ 粒子组成的树叶、体积光照、Bloom 辉光效果以及真实的物理材质渲染。
*   **📷 自定义照片墙**：树上挂载了 31 张拍立得风格照片（对应 12 月的每一天），支持**自定义上传替换**。
*   **🖐️ AI 手势控制**：集成 Google MediaPipe，支持隔空手势互动：
    *   **张开手掌 (Open Palm)**：圣诞树粒子离散 (Chaos Mode)。
    *   **握拳 (Closed Fist)**：圣诞树粒子聚拢成型 (Formed Mode)。
    *   **手势移动**：控制圣诞树旋转速度。
*   **🖼️ 桌面级应用**：基于 Electron 构建，支持 Windows 和 macOS，拥有原生级文件操作能力。
*   **🛠️ 离线可用**：所有 AI 模型和资源均已本地化，无网络环境也能流畅运行。

## 🛠️ 技术栈

*   **核心框架**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **3D 引擎**: [Three.js](https://threejs.org/) + [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
*   **桌面壳**: [Electron](https://www.electronjs.org/) + [electron-builder](https://www.electron.build/)
*   **AI 视觉**: [MediaPipe Tasks Vision](https://developers.google.com/mediapipe)
*   **特效**: [React Three Drei](https://github.com/pmndrs/drei) + [Postprocessing](https://github.com/pmndrs/react-postprocessing)

## 🚀 快速开始

### 环境要求
*   Node.js >= 16
*   npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

同时启动 Vite 前端服务和 Electron 主进程：

```bash
npm run dev
```

## 📦 打包构建

本项目配置了完整的跨平台打包脚本。

### Windows 打包 (EXE)

生成 Windows 安装包（支持在 macOS 上交叉编译）：

```bash
npm run build:win
```
*产物位置*: `release/Christmas Tree 3D Setup x.x.x.exe`

### macOS 打包 (DMG)

生成 macOS 安装镜像：

```bash
npm run build:mac
```
*产物位置*: `release/Christmas Tree 3D-x.x.x.dmg`

### 注意事项
由于项目包含 AI 模型和大量纹理，打包体积较大（约 300MB+）。

## 🎮 使用说明

1.  **旋转视角**：按住鼠标左键拖拽可旋转视角，滚轮缩放。
2.  **切换状态**：点击右下角 `Disperse/Assemble` 按钮，或使用手势控制树的聚合/离散。
3.  **替换照片**：
    *   点击右下角 `📷 PHOTOS` 按钮打开管理面板。
    *   点击任意格子，选择本地 JPG/PNG 图片即可替换对应位置的照片。
    *   替换后场景会自动刷新。
4.  **调试模式**：点击 `🛠 DEBUG` 可开启 AI 视觉调试窗口，查看摄像头识别状态。

## 📂 目录结构

```
├── electron/          # Electron 主进程代码
│   └── main.ts       # 窗口管理、IPC 通信、文件操作
├── src/               # React 渲染进程代码
│   ├── App.tsx       # 主应用逻辑、3D 场景、UI
│   └── ...
├── public/            # 静态资源
│   ├── models/       # MediaPipe AI 模型 (本地化)
│   └── photos/       # 默认照片素材
└── release/           # 打包产物目录
```

## 🤝 贡献

欢迎提交 Issue 或 Pull Request！

## 📄 许可证

MIT License
