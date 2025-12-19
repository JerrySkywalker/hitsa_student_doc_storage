# 后端服务

基于 Express + SQLite + JWT 的学生档案管理系统后端。

## 功能

- 学生档案 CRUD 操作
- 档案借出/归还管理
- 档案搜索和导出（CSV/XLSX）
- JWT 身份认证

## 开发

```bash
npm install
npm start
```

服务器默认运行在 `http://localhost:3000`

## API 文档

### 认证

- `POST /auth/login` - 登录（用户名: admin, 密码: password123）

### 学生档案

- `GET /students` - 获取学生列表（分页）
- `GET /students/:id` - 获取单个学生信息
- `POST /students` - 创建学生档案
- `PUT /students/:id` - 更新学生档案
- `DELETE /students/:id` - 删除学生档案
- `POST /students/search` - 搜索学生档案
- `POST /students/export` - 导出学生档案（CSV/XLSX）

### 档案管理

- `POST /archives/register` - 档案借出/归还登记

