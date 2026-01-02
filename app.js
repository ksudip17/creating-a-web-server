import { createReadStream } from 'node:fs';
import http from 'node:http';

const server = http.createServer(async(req, res) => {
    console.log(req.url);

    if(req.url === '/') {
        const readStream = await createReadStream('./public/index.html');
        readStream.pipe(res);
    } else {
        const readStream = await createReadStream(`./public/${req.url}`);
        readStream.on('error', (err) => {
            res.end('Not Found!');
            console.log(err.message);
        })
        readStream.pipe(res);
    }
});

server.listen(8080, "0.0.0.0",() => {
    console.log(`Server is listening on http://localhost:8080`);
})