const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const ExcelJS = require('exceljs');

const StudentModel = require('./models.student');
require('./db'); // 确保初始化数据库

const app = express();
const PORT = process.env.PORT || 3000;

// 为了简单演示，使用固定的 JWT 密钥和一个内置用户
const JWT_SECRET = 'demo-secret-key';
const DEMO_USER = {
  username: 'admin',
  password: 'password123'
};

app.use(cors());
app.use(express.json());

// 简单健康检查
app.get('/', (req, res) => {
  res.json({ message: 'Student archives backend is running.' });
});

/**
 * 登录接口（模拟）
 * POST /auth/login
 * body: { username, password }
 * 响应: { token }
 */
app.post('/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    const token = jwt.sign(
      { username },
      JWT_SECRET,
      { expiresIn: '2h' }
    );
    return res.json({ token });
  }
  return res.status(401).json({ error: '用户名或密码错误' });
});

/**
 * JWT 认证中间件
 * 需要在 Authorization: Bearer <token>
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ error: '未提供 Authorization 头' });
  }
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ error: '无效的 Authorization 格式' });
  }
  const token = parts[1];
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: '无效或过期的 token' });
    }
    req.user = decoded;
    next();
  });
}

/**
 * POST /archives/register
 * body: { studentId, action }
 * action = 'borrow' 表示借出 -> 档案状态设为 '非在库'
 * action = 'return' 表示归还 -> 档案状态设为 '在库'
 * 需要 JWT
 */
app.post('/archives/register', authMiddleware, async (req, res) => {
  const { studentId, action } = req.body || {};
  if (!studentId || !action) {
    return res.status(400).json({ error: '缺少参数 studentId 或 action' });
  }
  if (!['borrow', 'return'].includes(action)) {
    return res.status(400).json({ error: 'action 只能为 borrow 或 return' });
  }

  const newStatus = action === 'borrow' ? '非在库' : '在库';

  try {
    const student = await StudentModel.findByStudentId(studentId);
    if (!student) {
      return res.status(404).json({ error: '未找到该学生档案' });
    }

    const updated = await StudentModel.updateArchiveStatus(studentId, newStatus);
    if (!updated) {
      return res.status(500).json({ error: '更新档案状态失败' });
    }

    const updatedStudent = await StudentModel.findByStudentId(studentId);
    return res.json({
      message: '档案状态更新成功',
      archiveStatus: updatedStudent.archiveStatus,
      student: updatedStudent
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

/**
 * GET /students/:id
 * 获取学生档案信息（需要 JWT）
 * 路径参数 :id 为 studentId（学号）
 */
app.get('/students/:id', authMiddleware, async (req, res) => {
  const studentId = req.params.id;
  try {
    const student = await StudentModel.findByStudentId(studentId);
    if (!student) {
      return res.status(404).json({ error: '未找到该学生档案' });
    }
    return res.json(student);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

/**
 * GET /students
 * 学生列表查询（需要 JWT）
 * query 参数：page（默认 1），pageSize（默认 50）
 * 返回所有字段（包括备注）
 */
app.get('/students', authMiddleware, async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const pageSize = Math.max(parseInt(req.query.pageSize, 10) || 50, 1);
  const offset = (page - 1) * pageSize;

  try {
    const list = await StudentModel.list(offset, pageSize);
    return res.json({
      page,
      pageSize,
      count: list.length,
      data: list
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

/**
 * POST /students
 * 创建学生档案（需要 JWT）
 * body 至少需要: { studentId, name, idNumber }
 * 其他字段可选：archiveStatus, bachelorStatus, masterStatus, doctorStatus,
 * workMaterialStatus, partyMaterialStatus, politicalStatus,
 * ccpMaterialStatus, hrCorrectionRemark, partyCorrectionRemark,
 * applyPartyDate, activistDate, developmentObjectDate, joinPartyDate
 */
app.post('/students', authMiddleware, async (req, res) => {
  const { studentId, name, idNumber } = req.body || {};
  if (!studentId || !name || !idNumber) {
    return res.status(400).json({ error: 'studentId、name、idNumber 为必填' });
  }

  // 校验备注长度（最多 100 字）
  const { hrCorrectionRemark, partyCorrectionRemark } = req.body || {};
  if (
    (typeof hrCorrectionRemark === 'string' && hrCorrectionRemark.length > 100) ||
    (typeof partyCorrectionRemark === 'string' && partyCorrectionRemark.length > 100)
  ) {
    return res
      .status(400)
      .json({ error: '人事档案勘误备注和党员档案勘误备注长度需在 100 字以内' });
  }

  try {
    const existed = await StudentModel.findByStudentId(studentId);
    if (existed) {
      return res.status(409).json({ error: '该学号已存在' });
    }

    const result = await StudentModel.create(req.body);
    const created = await StudentModel.findByStudentId(studentId);
    return res.status(201).json({ id: result.id, student: created });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

/**
 * PUT /students/:id
 * 更新学生档案（需要 JWT）
 * :id 为 studentId，body 中为需要更新的字段（除 studentId 外）
 */
app.put('/students/:id', authMiddleware, async (req, res) => {
  const studentId = req.params.id;

  // 校验备注长度（最多 100 字）
  const { hrCorrectionRemark, partyCorrectionRemark } = req.body || {};
  if (
    (typeof hrCorrectionRemark === 'string' && hrCorrectionRemark.length > 100) ||
    (typeof partyCorrectionRemark === 'string' && partyCorrectionRemark.length > 100)
  ) {
    return res
      .status(400)
      .json({ error: '人事档案勘误备注和党员档案勘误备注长度需在 100 字以内' });
  }
  try {
    const existed = await StudentModel.findByStudentId(studentId);
    if (!existed) {
      return res.status(404).json({ error: '未找到该学生档案' });
    }

    const ok = await StudentModel.update(studentId, req.body || {});
    if (!ok) {
      return res.status(400).json({ error: '没有可更新的字段' });
    }

    const updated = await StudentModel.findByStudentId(studentId);
    return res.json({ message: '更新成功', student: updated });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

/**
 * DELETE /students/:id
 * 删除学生档案（需要 JWT）
 * :id 为 studentId
 */
app.delete('/students/:id', authMiddleware, async (req, res) => {
  const studentId = req.params.id;
  try {
    const existed = await StudentModel.findByStudentId(studentId);
    if (!existed) {
      return res.status(404).json({ error: '未找到该学生档案' });
    }

    const ok = await StudentModel.delete(studentId);
    if (!ok) {
      return res.status(500).json({ error: '删除失败' });
    }

    return res.json({ message: '删除成功' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

/**
 * POST /students/search
 * 数据库搜索接口（需要 JWT）
 * body 为筛选条件：
 *  - 可选精确字段：studentId, name, idNumber, archiveStatus,
 *    bachelorStatus, masterStatus, doctorStatus,
 *    workMaterialStatus, partyMaterialStatus, politicalStatus,
 *    ccpMaterialStatus
 *  - keyword: 模糊搜索（name, idNumber, hrCorrectionRemark, partyCorrectionRemark）
 */
app.post('/students/search', authMiddleware, async (req, res) => {
  const filters = req.body || {};
  try {
    const results = await StudentModel.search(filters);
    return res.json({
      count: results.length,
      data: results
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

/**
 * POST /students/export
 * 导出搜索结果为 CSV 或 XLSX（需要 JWT）
 * body: {
 *   format: 'csv' | 'xlsx'  // 默认 csv
 *   ...filters              // 与 /students/search 相同的筛选条件
 * }
 */
app.post('/students/export', authMiddleware, async (req, res) => {
  const { format = 'csv', ...filters } = req.body || {};

  try {
    const rows = await StudentModel.search(filters);

    const columns = [
      'id',
      'studentId',
      'name',
      'idNumber',
      'archiveStatus',
      'bachelorStatus',
      'masterStatus',
      'doctorStatus',
      'workMaterialStatus',
      'partyMaterialStatus',
      'politicalStatus',
      'ccpMaterialStatus',
      'hrCorrectionRemark',
      'partyCorrectionRemark',
      'applyPartyDate',
      'activistDate',
      'developmentObjectDate',
      'joinPartyDate'
    ];

    if (format === 'xlsx') {
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet('Students');

      sheet.addRow(columns);
      rows.forEach((row) => {
        sheet.addRow(columns.map((c) => row[c]));
      });

      const buffer = await workbook.xlsx.writeBuffer();

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader('Content-Disposition', 'attachment; filename="students.xlsx"');
      return res.send(Buffer.from(buffer));
    }

    // 默认为 CSV 导出
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="students.csv"');

    const escapeCsv = (value) => {
      if (value === null || value === undefined) return '';
      const str = String(value);
      if (/[",\n\r]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const lines = [];
    lines.push(columns.join(','));
    rows.forEach((row) => {
      const line = columns.map((c) => escapeCsv(row[c])).join(',');
      lines.push(line);
    });

    return res.send(lines.join('\r\n'));
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: '服务器内部错误' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


