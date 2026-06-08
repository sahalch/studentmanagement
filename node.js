const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        let students = JSON.parse(
            fs.readFileSync("text.json", "utf8")
        );

        let list = "";

        for (let i = 0; i < students.length; i++) {
            list += `
                <li>
                    ${students[i]}
                    <a href="/delete?id=${i}">
                        <button>Delete</button>
                    </a>
                </li>
            `;
        }

        res.end(`
            <h1>Student Management System</h1>

            <form action="/add">
                <input
                    type="text"
                    name="name"
                    placeholder="Enter Student Name"
                    required
                >
                <button>Add Student</button>
            </form>

            <h3>Student List</h3>

            <ul>
                ${list}
            </ul>
        `);

    }

    else if (req.url.startsWith("/add")) {

        let students = JSON.parse(
            fs.readFileSync("text.json", "utf8")
        );

        let name = req.url.split("=")[1];

        students.push(name);

        fs.writeFileSync(
            "text.json",
            JSON.stringify(students)
        );

        res.writeHead(302, { Location: "/" });
        res.end();

    }

    else if (req.url.startsWith("/delete")) {

        let students = JSON.parse(
            fs.readFileSync("text.json", "utf8")
        );

        let id = req.url.split("=")[1];

        students.splice(id, 1);

        fs.writeFileSync(
            "text.json",
            JSON.stringify(students)
        );

        res.writeHead(302, { Location: "/" });
        res.end();

    }

    else {
        res.statusCode = 404;
        res.end("Page Not Found");
    }

});

server.listen(3009);

console.log("localhost:3009");