# Flutter 移动应用

基于 Flutter 的跨平台移动应用，支持 Android 和 iOS。

## 环境要求

- Flutter SDK (3.0.0 或更高版本)
- Dart SDK
- Android Studio (Android 开发)
- Xcode (iOS 开发，仅 macOS)

## 安装 Flutter

如果还没有安装 Flutter，请访问 [Flutter 官网](https://flutter.dev/docs/get-started/install) 进行安装。

## 开发

```bash
# 安装依赖
flutter pub get

# 运行 Android 应用
flutter run -d android

# 运行 iOS 应用（仅 macOS）
flutter run -d ios

# 查看可用设备
flutter devices
```

## 构建

```bash
# Android APK
flutter build apk

# Android App Bundle
flutter build appbundle

# iOS (仅 macOS)
flutter build ios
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

