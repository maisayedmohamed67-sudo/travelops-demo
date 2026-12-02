// Prints the fingerprint the server will show at /api/status for the files in this folder.
// After a push, the live site runs this version once /api/status shows the same value.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), lang = require('../lib/lang');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const parts = [read('index.html'), read('web/login.html'), read('web/accounts.html'), lang.script(root), ...fs.readdirSync(path.join(root, 'lib')).sort().map(f => read('lib/' + f))];
console.log(crypto.createHash('sha1').update(parts.join('\n')).digest('hex').slice(0, 10));
