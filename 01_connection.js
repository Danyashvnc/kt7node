const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ':)',    
    database: 'mysql'      
});

connection.connect(function (err) {
    if (err) {
        return console.error('Ошибка подключения: ' + err.message);
    }
    console.log('Подключение к серверу MySQL успешно установлено');
    console.log('ID соединения: ' + connection.threadId);

    connection.end(function (err) {
        if (err) {
            return console.error('Ошибка при закрытии: ' + err.message);
        }
        console.log('Подключение закрыто');
    });
});
