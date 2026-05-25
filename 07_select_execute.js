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

    const sql = 'SELECT id, name, age, email FROM users WHERE age > ?';
    const params = [20];

    connection.execute(sql, params, function (err, results) {
        if (err) return console.error('Ошибка: ' + err.message);

        console.log('Фильтр: age > 20');
        console.log('Найдено записей: ' + results.length);
        console.log(results);

        connection.end();
    });
});
