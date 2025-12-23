const os = require('node:os')
const fs = require('node:fs')
const path = require('path')
// const obj = {
//   name: "mohamed",
//   email: "mohamed_t@gmail.com",
//   password: "hjsdk123",
// };
// console.log(Object.keys(obj).join(','),Object.keys(obj).map(key => obj[key]));
// console.log(Object.keys(obj).map(() => "?").join(','))
const value = fs.readFileSync('file.txt','utf-8');
console.log(path)
console.log(__filename,__dirname)