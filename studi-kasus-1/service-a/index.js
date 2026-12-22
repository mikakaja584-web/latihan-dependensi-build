const chalk = require('chalk');
const http = require('http');

http.createServer((req, res) => {
    res.end('Service A - chalk 4.1.2');
}).listen(3001, () => {
    console.log(chalk.green('Service A berjalan di port 3001'));
});
