const db = require('./db');

/**
 * 学生档案模型封装
 */
class StudentModel {
  /**
   * 根据学号查询
   */
  static findByStudentId(studentId) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM students WHERE studentId = ?',
        [studentId],
        (err, row) => {
          if (err) return reject(err);
          resolve(row || null);
        }
      );
    });
  }

  /**
   * 创建学生档案
   * data 中字段：
   * - studentId, name, idNumber, archiveStatus,
   * - bachelorStatus, masterStatus, doctorStatus,
   * - workMaterialStatus, partyMaterialStatus, politicalStatus,
   * - ccpMaterialStatus, hrCorrectionRemark, partyCorrectionRemark,
   * - applyPartyDate, activistDate, developmentObjectDate, joinPartyDate
   */
  static create(data) {
    const {
      studentId,
      name,
      idNumber,
      archiveStatus = '在库',
      bachelorStatus = '无需',
      masterStatus = '无需',
      doctorStatus = '无需',
      workMaterialStatus = '无需',
      partyMaterialStatus = '无需',
      politicalStatus = '群众',
      ccpMaterialStatus = '无需',
      hrCorrectionRemark = '',
      partyCorrectionRemark = '',
      applyPartyDate = 'NaN',
      activistDate = 'NaN',
      developmentObjectDate = 'NaN',
      joinPartyDate = 'NaN'
    } = data;

    return new Promise((resolve, reject) => {
      db.run(
        `
        INSERT INTO students (
          studentId, name, idNumber, archiveStatus,
          bachelorStatus, masterStatus, doctorStatus,
          workMaterialStatus, partyMaterialStatus, politicalStatus,
          ccpMaterialStatus, hrCorrectionRemark, partyCorrectionRemark,
          applyPartyDate, activistDate, developmentObjectDate, joinPartyDate
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          studentId,
          name,
          idNumber,
          archiveStatus,
          bachelorStatus,
          masterStatus,
          doctorStatus,
          workMaterialStatus,
          partyMaterialStatus,
          politicalStatus,
          ccpMaterialStatus,
          hrCorrectionRemark,
          partyCorrectionRemark,
          applyPartyDate,
          activistDate,
          developmentObjectDate,
          joinPartyDate
        ],
        function (err) {
          if (err) return reject(err);
          resolve({ id: this.lastID });
        }
      );
    });
  }

  /**
   * 更新学生档案（除学号外字段）
   */
  static update(studentId, data) {
    return new Promise((resolve, reject) => {
      // 构造动态 UPDATE 语句（简单处理：只允许部分已知字段）
      const allowedFields = [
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

      const setParts = [];
      const values = [];

      allowedFields.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(data, field)) {
          setParts.push(`${field} = ?`);
          values.push(data[field]);
        }
      });

      if (setParts.length === 0) {
        return resolve(false);
      }

      values.push(studentId);

      const sql = `UPDATE students SET ${setParts.join(', ')} WHERE studentId = ?`;

      db.run(sql, values, function (err) {
        if (err) return reject(err);
        resolve(this.changes > 0);
      });
    });
  }

  /**
   * 删除学生档案
   */
  static delete(studentId) {
    return new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM students WHERE studentId = ?',
        [studentId],
        function (err) {
          if (err) return reject(err);
          resolve(this.changes > 0);
        }
      );
    });
  }

  /**
   * 列表查询（分页）
   */
  static list(offset = 0, limit = 50) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM students ORDER BY id LIMIT ? OFFSET ?',
        [limit, offset],
        (err, rows) => {
          if (err) return reject(err);
          resolve(rows || []);
        }
      );
    });
  }

  /**
   * 条件搜索
   * filters 支持字段：
   * - studentId, name, idNumber, archiveStatus,
   *   bachelorStatus, masterStatus, doctorStatus,
   *   workMaterialStatus, partyMaterialStatus, politicalStatus,
   *   ccpMaterialStatus
   * - keyword: 模糊搜索（name, idNumber, hrCorrectionRemark, partyCorrectionRemark）
   */
  static search(filters = {}) {
    return new Promise((resolve, reject) => {
      const whereParts = [];
      const values = [];

      const exactFields = [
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
        'ccpMaterialStatus'
      ];

      exactFields.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(filters, field) && filters[field] !== undefined && filters[field] !== null && filters[field] !== '') {
          whereParts.push(`${field} = ?`);
          values.push(filters[field]);
        }
      });

      if (filters.keyword && typeof filters.keyword === 'string') {
        const like = `%${filters.keyword}%`;
        whereParts.push(
          '(name LIKE ? OR idNumber LIKE ? OR hrCorrectionRemark LIKE ? OR partyCorrectionRemark LIKE ?)'
        );
        values.push(like, like, like, like);
      }

      let sql = 'SELECT * FROM students';
      if (whereParts.length > 0) {
        sql += ' WHERE ' + whereParts.join(' AND ');
      }
      sql += ' ORDER BY id';

      db.all(sql, values, (err, rows) => {
        if (err) return reject(err);
        resolve(rows || []);
      });
    });
  }

  /**
   * 更新档案状态（在库/非在库）
   */
  static updateArchiveStatus(studentId, status) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE students SET archiveStatus = ? WHERE studentId = ?',
        [status, studentId],
        function (err) {
          if (err) return reject(err);
          resolve(this.changes > 0);
        }
      );
    });
  }
}

module.exports = StudentModel;


