const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ':)',
    database: 'usersdb'
});

connection.connect(function (err) {
    if (err) return console.error(err.message);
    console.log('Подключение установлено');

    const sql = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            age INT,
            email VARCHAR(255) UNIQUE
        )
    `;

    connection.query(sql, function (err, results) {
        if (err) return console.error('Ошибка: ' + err.message);
        console.log('Таблица users создана');
        console.log(results);
        connection.end();
    });
});
