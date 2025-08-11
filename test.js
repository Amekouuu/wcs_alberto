const log = require('./log');

log.info('This is info');
log.warning('This is a warning');

var Person = require('./Person.js');
var p = new Person('Ed', 'Wawence');
console.log(p.fullName());


var http = require('http');

var server = http.createServer(function (req, res) {
    // This callback runs every time someone accesses the server
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello from your Node.js server!\n');
});

server.listen(5000);
console.log('Node.js web server at port 5000 is running..');