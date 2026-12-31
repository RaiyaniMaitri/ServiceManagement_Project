
const http = require('http');

const url = 'http://localhost:3000/api/dashboard/stats?userId=3';

http.get(url, (res) => {
    let data = '';
    console.log('Status Code:', res.statusCode);
    console.log('Headers:', res.headers);

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log('Response Body:');
        console.log(data.substring(0, 1000));
    });
}).on('error', (err) => {
    console.error('Error:', err.message);
});
