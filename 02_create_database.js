const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ':)'
});

connection.connect(function (err) {
    if (err) {
        return console.error('Ошибка подключения: ' + err.message);
    }
    console.log('Подключение установлено');

    const sql = 'CREATE DATABASE IF NOT EXISTS usersdb';

    connection.query(sql, function (err, results) {
        if (err) {
            return console.error('Ошибка: ' + err.message);
        }
        console.log('База данных usersdb создана');
        console.log(results);

        connection.end();
    });
});
