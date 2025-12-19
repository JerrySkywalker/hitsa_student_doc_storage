const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 使用本地文件数据库，确保无需额外配置
const dbPath = path.join(__dirname, 'students.db');
const db = new sqlite3.Database(dbPath);

// 初始化表结构
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      studentId TEXT UNIQUE NOT NULL,                 -- 学号
      name TEXT NOT NULL,                             -- 姓名
      idNumber TEXT NOT NULL,                         -- 身份证号
      archiveStatus TEXT NOT NULL DEFAULT '在库',     -- 档案状态（在库/非在库）
      bachelorStatus TEXT NOT NULL DEFAULT '无需',    -- 本科档案状态（有/无/无需）
      masterStatus TEXT NOT NULL DEFAULT '无需',      -- 硕士档案状态（有/无/无需）
      doctorStatus TEXT NOT NULL DEFAULT '无需',      -- 博士档案状态（有/无/无需）
      workMaterialStatus TEXT NOT NULL DEFAULT '无需',-- 工作材料（有/无/无需）
      partyMaterialStatus TEXT NOT NULL DEFAULT '无需',-- 党员材料（有/无/无需）
      politicalStatus TEXT NOT NULL DEFAULT '群众',   -- 政治面貌（群众/共青团员/中共党员/其他）
      ccpMaterialStatus TEXT NOT NULL DEFAULT '无需', -- 中共党员材料状态（有/无/无需）
      hrCorrectionRemark TEXT NOT NULL DEFAULT '',    -- 人事档案勘误备注（选填，100 字内）
      partyCorrectionRemark TEXT NOT NULL DEFAULT '', -- 党员档案勘误备注（选填，100 字内）
      applyPartyDate TEXT NOT NULL DEFAULT 'NaN',     -- 提交入党申请书时间（YYYYMMDD/NaN）
      activistDate TEXT NOT NULL DEFAULT 'NaN',       -- 确定为积极分子时间（YYYYMMDD/NaN）
      developmentObjectDate TEXT NOT NULL DEFAULT 'NaN', -- 确定为发展对象时间（YYYYMMDD/NaN）
      joinPartyDate TEXT NOT NULL DEFAULT 'NaN'       -- 入党时间（YYYYMMDD/NaN）
    )
  `);

  // 兼容旧数据库：如果之前已经存在 students 表但没有新字段，尝试通过 ALTER TABLE 添加
  db.run(
    "ALTER TABLE students ADD COLUMN hrCorrectionRemark TEXT NOT NULL DEFAULT ''",
    (err) => {
      if (err && !/duplicate column name/i.test(err.message)) {
        console.error('无法添加 hrCorrectionRemark 列：', err.message);
      }
    }
  );

  db.run(
    "ALTER TABLE students ADD COLUMN partyCorrectionRemark TEXT NOT NULL DEFAULT ''",
    (err) => {
      if (err && !/duplicate column name/i.test(err.message)) {
        console.error('无法添加 partyCorrectionRemark 列：', err.message);
      }
    }
  );

  // 简单插入一条示例数据（如果不存在）
  db.run(
    `
      INSERT OR IGNORE INTO students (
        studentId, name, idNumber, archiveStatus,
        bachelorStatus, masterStatus, doctorStatus,
        workMaterialStatus, partyMaterialStatus, politicalStatus,
        ccpMaterialStatus, hrCorrectionRemark, partyCorrectionRemark,
        applyPartyDate, activistDate, developmentObjectDate, joinPartyDate
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      '20250001',
      '张三',
      '110101199901010011',
      '在库',
      '有',
      '无',
      '无需',
      '有',
      '无',
      '共青团员',
      '无需',
      '20200101',
      '20200601',
      'NaN',
      'NaN',
      '',
      ''
    ]
  );
});

module.exports = db;


