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

    connection.query('SELECT * FROM users', function (err, results, fields) {
        if (err) return console.error('Ошибка: ' + err.message);

        console.log('Получено записей: ' + results.length);
        console.log('Тип результата: ' + Array.isArray(results)); // true
        console.log(results); 

        results.forEach(function (row) {
            console.log(row.id + ' | ' + row.name + ' | ' + row.age + ' | ' + row.email);
        });

        connection.end();
    });
});
