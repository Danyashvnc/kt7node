const mysql = require('mysql2/promise');

async function main() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: ':)',
        database: 'usersdb'
    });

    console.log('Подключение установлено (через промисы)');

    try {
        const [insertResult] = await connection.execute(
            'INSERT INTO users (name, age, email) VALUES (?, ?, ?)',
            ['Misha', 33, 'misha@gmail.com']
        );
        console.log('INSERT — добавлен ID:', insertResult.insertId);

        const [rows] = await connection.execute(
            'SELECT * FROM users WHERE age >= ? ORDER BY age',
            [25]
        );
        console.log('SELECT age >= 25 — найдено:', rows.length);
        console.log(rows);

        const [upd] = await connection.execute(
            'UPDATE users SET age = age + 1 WHERE name = ?',
            ['Misha']
        );
        console.log('UPDATE — затронуто строк:', upd.affectedRows);

        const [del] = await connection.execute(
            'DELETE FROM users WHERE name = ?',
            ['Misha']
        );
        console.log('DELETE — затронуто строк:', del.affectedRows);

    } catch (err) {
        console.error('Ошибка SQL:', err.message);
    } finally {
        await connection.end();
        console.log('Подключение закрыто');
    }
}

main();