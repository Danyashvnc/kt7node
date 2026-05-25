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

    const sql = 'UPDATE users SET age = ? WHERE name = ?';
    const data = [20, 'Kirill'];

    connection.query(sql, data, function (err, results) {
        if (err) return console.error('Ошибка: ' + err.message);
        console.log('Обновлено записей: ' + results.affectedRows);
        console.log(results);
        connection.end();
    });
});