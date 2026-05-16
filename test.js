const http = require('http');

const makeRequest = (options, postData) => {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    body: data
                });
            });
        });

        req.on('error', (e) => {
            reject(e);
        });

        if (postData) {
            req.write(postData);
        }
        req.end();
    });
};

async function runTests() {
    console.log("=== Running Automated Tests ===");

    try {
        // 1. Test Login
        console.log("\n[1] Testing Login...");
        const loginData = JSON.stringify({ username: "admin", password: "1234" });
        const loginRes = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/auth/login',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(loginData)
            }
        }, loginData);
        console.log(`Response Code: ${loginRes.statusCode}`);
        console.log(`Response Body: ${loginRes.body}`);

        // 2. Test Add FIR
        console.log("\n[2] Testing Add FIR...");
        const firData = JSON.stringify({ title: "Automated Robbery Test", description: "Automated test description for a robbery." });
        const firRes = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/fir/add',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(firData)
            }
        }, firData);
        console.log(`Response Code: ${firRes.statusCode}`);
        console.log(`Response Body: ${firRes.body}`);

        // 3. Test View Cases
        console.log("\n[3] Testing View Cases...");
        const casesRes = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/cases',
            method: 'GET'
        });
        console.log(`Response Code: ${casesRes.statusCode}`);
        console.log(`Response Body: ${casesRes.body}`);

    } catch (error) {
        console.error("Error running tests:", error);
    }
}

runTests();
