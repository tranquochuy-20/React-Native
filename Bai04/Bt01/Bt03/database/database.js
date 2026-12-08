
import * as SQLite from 'expo-sqlite';

let db;

export async function initDatabase() {
  db = await SQLite.openDatabaseAsync('StudentApp.db');

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      score REAL NOT NULL CHECK(score >= 0 AND score <= 10),
      FOREIGN KEY (class_id) REFERENCES classes(id)
        ON DELETE CASCADE
    );
  `);

  const result = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM classes'
  );

  if (result.total === 0) {
    const classes = [
      'Công nghệ thông tin',
      'Thiết kế đồ họa',
      'Quản trị mạng'
    ];

    for (const name of classes) {
      await db.runAsync(
        'INSERT INTO classes (name) VALUES (?)',
        [name]
      );
    }
  }

  const studentCount = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM students'
  );

  if (studentCount.total === 0) {
    const sampleStudents = [
      [1, 'SV001', 'Nguyễn Văn An', 'an@gmail.com', '0901000001', 8.5],
      [1, 'SV002', 'Trần Quốc Huy', 'huy@gmail.com', '0901000002', 9],
      [1, 'SV003', 'Lê Minh Tuấn', 'tuan@gmail.com', '0901000003', 7.5],
      [1, 'SV004', 'Phạm Thị Lan', 'lan@gmail.com', '0901000004', 8],
      [1, 'SV005', 'Hoàng Văn Nam', 'nam@gmail.com', '0901000005', 6.5],
      [1, 'SV006', 'Đỗ Thị Mai', 'mai@gmail.com', '0901000006', 9.2],
      [1, 'SV007', 'Võ Minh Đức', 'duc@gmail.com', '0901000007', 7],
      [2, 'SV008', 'Nguyễn Thị Hoa', 'hoa@gmail.com', '0901000008', 8.8],
      [2, 'SV009', 'Trần Minh Khang', 'khang@gmail.com', '0901000009', 7.8],
      [2, 'SV010', 'Lê Hoàng Phúc', 'phuc@gmail.com', '0901000010', 8],
      [2, 'SV011', 'Phạm Văn Bình', 'binh@gmail.com', '0901000011', 6.8],
      [2, 'SV012', 'Nguyễn Thị Ngọc', 'ngoc@gmail.com', '0901000012', 9.5],
      [2, 'SV013', 'Đặng Minh Tâm', 'tam@gmail.com', '0901000013', 7.2],
      [2, 'SV014', 'Bùi Văn Long', 'long@gmail.com', '0901000014', 8.1],
      [3, 'SV015', 'Nguyễn Văn Hải', 'hai@gmail.com', '0901000015', 7.5],
      [3, 'SV016', 'Trần Thị Thu', 'thu@gmail.com', '0901000016', 8.6],
      [3, 'SV017', 'Lê Quốc Bảo', 'bao@gmail.com', '0901000017', 9],
      [3, 'SV018', 'Phạm Minh Quân', 'quan@gmail.com', '0901000018', 6.5],
      [3, 'SV019', 'Hoàng Thị Vy', 'vy@gmail.com', '0901000019', 8.3],
      [3, 'SV020', 'Võ Thanh Tùng', 'tung@gmail.com', '0901000020', 7.9]
    ];

    for (const s of sampleStudents) {
      await db.runAsync(
        `INSERT INTO students
        (class_id, code, fullname, email, phone, score)
        VALUES (?, ?, ?, ?, ?, ?)`,
        s
      );
    }
  }

  return db;
}

export async function getClasses() {
  return await db.getAllAsync(
    'SELECT * FROM classes ORDER BY id'
  );
}

export async function addClass(name) {
  return await db.runAsync(
    'INSERT INTO classes (name) VALUES (?)',
    [name.trim()]
  );
}

export async function updateClass(id, name) {
  return await db.runAsync(
    'UPDATE classes SET name = ? WHERE id = ?',
    [name.trim(), id]
  );
}

export async function deleteClass(id) {
  return await db.runAsync(
    'DELETE FROM classes WHERE id = ?',
    [id]
  );
}

export async function getStudents(search = '', classId = 'all', sort = 'name') {
  let sql = `
    SELECT students.*, classes.name AS class_name
    FROM students
    JOIN classes ON students.class_id = classes.id
    WHERE (students.code LIKE ? OR students.fullname LIKE ?)
  `;

  const params = [`%${search}%`, `%${search}%`];

  if (classId !== 'all') {
    sql += ' AND students.class_id = ?';
    params.push(Number(classId));
  }

  if (sort === 'score') {
    sql += ' ORDER BY students.score DESC';
  } else {
    sql += ' ORDER BY students.fullname COLLATE NOCASE ASC';
  }

  return await db.getAllAsync(sql, params);
}

export async function addStudent(student) {
  return await db.runAsync(
    `INSERT INTO students
    (class_id, code, fullname, email, phone, score)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      Number(student.class_id),
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone.trim(),
      Number(student.score)
    ]
  );
}

export async function updateStudent(id, student) {
  return await db.runAsync(
    `UPDATE students
    SET class_id = ?, code = ?, fullname = ?,
    email = ?, phone = ?, score = ?
    WHERE id = ?`,
    [
      Number(student.class_id),
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone.trim(),
      Number(student.score),
      id
    ]
  );
}

export async function deleteStudent(id) {
  return await db.runAsync(
    'DELETE FROM students WHERE id = ?',
    [id]
  );
}

export async function getStatistics() {
  return await db.getAllAsync(`
    SELECT
      classes.id,
      classes.name,
      COUNT(students.id) AS total_students,
      ROUND(AVG(students.score), 2) AS average_score
    FROM classes
    LEFT JOIN students ON classes.id = students.class_id
    GROUP BY classes.id, classes.name
    ORDER BY classes.id
  `);
}
