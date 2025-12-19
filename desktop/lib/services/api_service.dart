import 'package:dio/dio.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// API 服务类
/// 负责与后端 API 通信
class ApiService {
  static const String baseUrl = 'http://localhost:3000';
  late Dio _dio;
  String? _token;

  ApiService() {
    _dio = Dio(BaseOptions(
      baseUrl: baseUrl,
      connectTimeout: const Duration(seconds: 5),
      receiveTimeout: const Duration(seconds: 3),
    ));

    _dio.interceptors.add(InterceptorsWrapper(
      onRequest: (options, handler) async {
        // 添加 token 到请求头
        if (_token != null) {
          options.headers['Authorization'] = 'Bearer $_token';
        }
        return handler.next(options);
      },
      onError: (error, handler) {
        // 统一错误处理
        return handler.next(error);
      },
    ));

    _loadToken();
  }

  /// 从本地存储加载 token
  Future<void> _loadToken() async {
    final prefs = await SharedPreferences.getInstance();
    _token = prefs.getString('auth_token');
  }

  /// 保存 token 到本地存储
  Future<void> _saveToken(String token) async {
    _token = token;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('auth_token', token);
  }

  /// 登录
  Future<String> login(String username, String password) async {
    try {
      final response = await _dio.post(
        '/auth/login',
        data: {
          'username': username,
          'password': password,
        },
      );
      final token = response.data['token'] as String;
      await _saveToken(token);
      return token;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 登出
  Future<void> logout() async {
    _token = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('auth_token');
  }

  /// 获取学生列表
  Future<Map<String, dynamic>> getStudents({
    int page = 1,
    int pageSize = 50,
  }) async {
    try {
      final response = await _dio.get(
        '/students',
        queryParameters: {
          'page': page,
          'pageSize': pageSize,
        },
      );
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 获取单个学生信息
  Future<Map<String, dynamic>> getStudent(String studentId) async {
    try {
      final response = await _dio.get('/students/$studentId');
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 创建学生档案
  Future<Map<String, dynamic>> createStudent(Map<String, dynamic> data) async {
    try {
      final response = await _dio.post('/students', data: data);
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 更新学生档案
  Future<Map<String, dynamic>> updateStudent(
    String studentId,
    Map<String, dynamic> data,
  ) async {
    try {
      final response = await _dio.put('/students/$studentId', data: data);
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 删除学生档案
  Future<void> deleteStudent(String studentId) async {
    try {
      await _dio.delete('/students/$studentId');
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 搜索学生
  Future<List<dynamic>> searchStudents(Map<String, dynamic> filters) async {
    try {
      final response = await _dio.post('/students/search', data: filters);
      return response.data['data'] as List<dynamic>;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 档案借出/归还
  Future<Map<String, dynamic>> registerArchive(
    String studentId,
    String action, // 'borrow' 或 'return'
  ) async {
    try {
      final response = await _dio.post(
        '/archives/register',
        data: {
          'studentId': studentId,
          'action': action,
        },
      );
      return response.data;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 导出数据
  Future<List<int>> exportStudents({
    Map<String, dynamic>? filters,
    String format = 'csv', // 'csv' 或 'xlsx'
  }) async {
    try {
      final response = await _dio.post(
        '/students/export',
        data: {
          'format': format,
          ...?filters,
        },
        options: Options(
          responseType: ResponseType.bytes,
        ),
      );
      return response.data as List<int>;
    } catch (e) {
      throw _handleError(e);
    }
  }

  /// 统一错误处理
  String _handleError(dynamic error) {
    if (error is DioException) {
      if (error.response != null) {
        final data = error.response!.data;
        if (data is Map && data.containsKey('error')) {
          return data['error'] as String;
        }
        return '请求失败: ${error.response!.statusCode}';
      } else if (error.type == DioExceptionType.connectionTimeout ||
          error.type == DioExceptionType.receiveTimeout) {
        return '连接超时，请检查网络';
      } else if (error.type == DioExceptionType.connectionError) {
        return '无法连接到服务器';
      }
      return '网络错误: ${error.message}';
    }
    return '未知错误: $error';
  }
}

