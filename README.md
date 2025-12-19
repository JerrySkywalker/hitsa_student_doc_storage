# 学生档案管理系统

一个完整的学生档案管理解决方案，包含后端服务、网页前端、桌面应用和移动应用。

## 项目结构

```
hitsa_student_doc_storage/
├── backend/          # 后端服务（Express + SQLite + JWT）
├── web/              # 网页前端（React + Vite）
├── desktop/          # 桌面应用（Flutter - Windows/Mac/Linux）
├── mobile/           # 移动应用（Flutter - Android/iOS）
└── README.md         # 本文件
```

## 快速开始

### 后端服务

```bash
cd backend
npm install
npm start
```

后端服务运行在 `http://localhost:3000`

### 网页前端

```bash
cd web
npm install
npm run dev
```

### 桌面应用（Flutter）

```bash
cd desktop
flutter pub get

# Windows
flutter run -d windows

# macOS
flutter run -d macos

# Linux
flutter run -d linux
```

### 移动应用（Flutter）

```bash
cd mobile
flutter pub get

# Android
flutter run -d android

# iOS (仅 macOS)
flutter run -d ios
```

## 技术栈

### 后端
- Node.js + Express
- SQLite 数据库
- JWT 身份认证

### 网页前端
- React
- Vite
- Axios

### 桌面应用
- **Flutter** - 跨平台桌面框架
- 支持 Windows、macOS、Linux

### 移动应用
- **Flutter** - 跨平台移动框架
- 支持 Android 和 iOS

## 功能特性

- ✅ 学生档案的增删改查
- ✅ 档案借出/归还管理
- ✅ 档案搜索和筛选
- ✅ 数据导出（CSV/XLSX）
- ✅ 多平台支持（Web/Desktop/Mobile）
- ✅ JWT 身份认证

## Flutter 项目设置

**重要：** 如果你还没有安装 Flutter，请先查看 [FLUTTER_SETUP.md](FLUTTER_SETUP.md) 了解详细的安装和配置步骤。

### 快速初始化 Flutter 项目

```bash
# 移动应用
cd mobile
flutter pub get
flutter create --platforms=android,ios .

# 桌面应用
cd desktop
flutter pub get
flutter create --platforms=windows,macos,linux .
```

## 开发说明

各子项目都有独立的配置文件和 README.md，请参考各自的文档进行开发：

- **后端**: `backend/README.md`
- **网页前端**: `web/README.md`
- **桌面应用**: `desktop/README.md`
- **移动应用**: `mobile/README.md`

## 技术优势

### 使用 Flutter 的优势

- ✅ **一套代码，多平台运行** - 移动端和桌面端共享大部分代码
- ✅ **高性能** - 编译为原生代码，性能接近原生应用
- ✅ **统一技术栈** - 减少学习成本和维护成本
- ✅ **丰富的 UI 组件** - Material Design 和 Cupertino 组件库
- ✅ **热重载** - 快速开发迭代

## 许可证

MIT

