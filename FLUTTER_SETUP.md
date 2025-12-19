# Flutter 项目设置指南

## 前置要求

### 1. 安装 Flutter SDK

访问 [Flutter 官网](https://flutter.dev/docs/get-started/install) 下载并安装 Flutter SDK。

安装完成后，运行以下命令验证：

```bash
flutter doctor
```

### 2. 配置开发环境

#### Android 开发（移动端）
- 安装 [Android Studio](https://developer.android.com/studio)
- 安装 Android SDK（通过 Android Studio 的 SDK Manager）
- 配置 Android 模拟器或连接真实设备

#### iOS 开发（移动端，仅 macOS）
- 安装 [Xcode](https://developer.apple.com/xcode/)
- 运行 `sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer`
- 运行 `sudo xcodebuild -runFirstLaunch`

#### 桌面开发

**Windows:**
- 安装 [Visual Studio 2019](https://visualstudio.microsoft.com/) 或更高版本
- 在安装时选择 "Desktop development with C++" 工作负载

**macOS:**
- 安装 Xcode（同上）

**Linux:**
- 安装必要的开发库：
  ```bash
  sudo apt-get install clang cmake ninja-build pkg-config libgtk-3-dev
  ```

### 3. 启用桌面支持

```bash
# Windows
flutter config --enable-windows-desktop

# macOS
flutter config --enable-macos-desktop

# Linux
flutter config --enable-linux-desktop
```

## 初始化项目

### 移动应用

```bash
cd mobile

# 获取依赖
flutter pub get

# 创建平台项目（如果还没有）
flutter create --platforms=android,ios .

# 运行应用
flutter run -d android  # 或 flutter run -d ios
```

### 桌面应用

```bash
cd desktop

# 获取依赖
flutter pub get

# 创建平台项目（如果还没有）
flutter create --platforms=windows,macos,linux .

# 运行应用
flutter run -d windows  # 或 macos/linux
```

## 常见问题

### 1. Flutter 命令未找到

确保 Flutter 已添加到系统 PATH 环境变量中。

### 2. 无法连接到后端 API

确保后端服务正在运行（`cd backend && npm start`），并且 API 地址配置正确。

在 `lib/services/api_service.dart` 中检查 `baseUrl` 设置。

### 3. 平台特定文件缺失

运行 `flutter create --platforms=<platform> .` 来生成平台特定的配置文件。

例如：
- `flutter create --platforms=android,ios .` （移动端）
- `flutter create --platforms=windows,macos,linux .` （桌面端）

## 下一步

1. 查看各子项目的 README.md 了解详细开发说明
2. 开始实现 UI 界面和业务逻辑
3. 参考 `lib/services/api_service.dart` 了解如何调用后端 API
4. 参考 `lib/models/student.dart` 了解数据模型结构

