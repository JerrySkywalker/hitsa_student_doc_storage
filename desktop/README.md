# Flutter 桌面应用

基于 Flutter 的跨平台桌面应用，支持 Windows、macOS 和 Linux。

## 环境要求

- Flutter SDK (3.0.0 或更高版本)
- Dart SDK
- 桌面平台开发工具：
  - **Windows**: Visual Studio 2019 或更高版本（包含 C++ 工具）
  - **macOS**: Xcode
  - **Linux**: GTK 开发库

## 安装 Flutter

如果还没有安装 Flutter，请访问 [Flutter 官网](https://flutter.dev/docs/get-started/install) 进行安装。

## 启用桌面支持

```bash
# 启用 Windows 支持
flutter config --enable-windows-desktop

# 启用 macOS 支持
flutter config --enable-macos-desktop

# 启用 Linux 支持
flutter config --enable-linux-desktop
```

## 开发

```bash
# 安装依赖
flutter pub get

# 运行 Windows 应用
flutter run -d windows

# 运行 macOS 应用
flutter run -d macos

# 运行 Linux 应用
flutter run -d linux

# 查看可用设备
flutter devices
```

## 构建

```bash
# Windows
flutter build windows

# macOS
flutter build macos

# Linux
flutter build linux
```

## 项目结构

```
lib/
├── main.dart              # 应用入口
├── models/                # 数据模型
├── services/              # API 服务
├── screens/               # 页面
├── widgets/               # 可复用组件
└── utils/                 # 工具类
```

