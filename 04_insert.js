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

    const sql = 'INSERT INTO users (name, age, email) VALUES (?, ?, ?)';
    const data = ['Kirill', 19, 'kirill@gmail.com'];

    connection.query(sql, data, function (err, results) {
        if (err) return console.error('Ошибка: ' + err.message);
        console.log('Запись добавлена. ID = ' + results.insertId);
        console.log(results);
        connection.end();
    });
});