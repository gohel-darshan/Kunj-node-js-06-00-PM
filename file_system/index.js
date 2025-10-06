// const fs = require ('fs');
// fs.writeFile('mytext.txt','this is my text file',function(err){
//     if (err) throw err;
//     console.log("file created");
// })
const fs = require('fs');

// fs.appendFile('example.txt', '\nMore text.', (err) => {
// if (err) throw err;
// console.log('Data appended!');
// });

// fs.readFile('example.txt', 'utf-8', (err, data) => {
// if (err) throw err;
// console.log(data);
// });

// fs.rename('example.txt', 'renamed.txt', (err) => {
// if (err) throw err;
// console.log('File renamed!');
// });

// fs.unlink('renamed.txt', (err) => {
// if (err) throw err;
// console.log('File deleted!');
// });

// if (fs.existsSync('mytext.txt')) {
// console.log('File exists.');
// } else {
// console.log('File does not exist.');
// }

fs.mkdir('newfolder', (err) => {
if (err) throw err;
console.log('Folder created!');
});
fs.rmdir('newfolder', (err) => {
if (err) throw err;
console.log('Folder deleted!');
});

