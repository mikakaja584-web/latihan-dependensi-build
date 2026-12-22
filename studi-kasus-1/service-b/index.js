import chalk from 'chalk';
import http from 'node:http';

http.createServer((req, res) => {
    res.end('Service B - chalk 5.3.0');
}).listen(3002, () => {
    console.log(chalk.blue('Service B berjalan di port 3002'));
});
