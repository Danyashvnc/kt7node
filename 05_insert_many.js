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

    const sql = 'INSERT INTO users (name, age, email) VALUES ?';
    const values = [
        ['Vovchik', 22, 'vovchik@gmail.com'],
        ['Andrey',  20, 'andrew@gmail.com' ],
        ['Dmitry',  25, 'dmitry@gmail.com' ],
        ['Alexey',  30, 'alexey@gmail.com' ]
    ];

    connection.query(sql, [values], function (err, results) {
        if (err) return console.error('Ошибка: ' + err.message);
        console.log('Добавлено записей: ' + results.affectedRows);
        console.log(results);
        connection.end();
    });
});