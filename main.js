const express = require("express");
const app = express();
const fs = require("fs");
const { json } = require("stream/consumers");
app.use(express.json());
const port = 3000;
app.listen(port, () => {
    console.log(`server is running at port ${port}`);
})
app.get("/", (req, res, next) => {
    res.json({ message: "landing page" })
})
app.post("/user", (req, res) => {

    const { id, name, age, email } = req.body;
    fs.readFile("./user.json", "utf-8", (error, data) => {
        if (error) {
            console.log(error.message);
            return;
        }
        const user = JSON.parse(data);
        const isExist = user.find((user) => {
            return user.id == id || user.email == email;
        });
        if (isExist) {
            return res.status(400).json({
                message: "ID OR EMAIL IS ALREADY TOKEND YA BASHA 🪽"
            })
        }
        user.push({
            id,
            name,
            age,
            email
        });
        fs.writeFile("./user.json", JSON.stringify(user), (error) => {
            if (error) {
                console.log(error.message);
                return;
            }
            res.status(201).json({

                message: "Done",

            });
        }
        )
    })
})


app.get("/user", (req, res,) => {
    fs.readFile("./user.json", "utf-8", (error, data) => {
        if (error) {
            console.log(error.message);
            return;
        }
        const user = JSON.parse(data);
        res.json(user);
    })
})
app.get("/user/getbyname" , (req, res) =>{
const {name} = req.query;
fs.readFile("./user.json" , "utf-8" , (error , data) =>{
    if (error) {
        console.log(error.message);
        return;
    }
    const user = JSON.parse(data)
    const founduser = user.find((user) => {
        return user.name == name;
    });
    if (!founduser) {
        return res.status(404).json({
            message: "USER NOT FOUND YA M3LM 🪽"
        })
    }
    res.status(200).json(founduser);
})
} );
app.get("/user/filterbyage" , (req, res) =>{
const {age} = req.query;
fs.readFile("./user.json" , "utf-8" , (error , data) =>{
    if (error) {
        console.log(error.message);
        return;
    }
    const user = JSON.parse(data)
    const filterbyage = user.filter((user) => {
        return user.age == Number(age);
    });
    if (filterbyage.length == 0) {
        return res.status(404).json({
            message: "USER NOT FOUND YA M3LM 🪽"
        })
    }
    res.status(200).json(filterbyage);
})
} );

app.get("/user/:id", (req, res) => {
    const { id } = req.params;
    fs.readFile("./user.json", "utf-8", (error, data) => {
        if (error) {
            console.log(error.message);
            return;
        }
        const user = JSON.parse(data);

        const founduser = user.find((user) => {
            return user.id == id;
        });
        if (!founduser) {
            return res.status(404).json({
                message: "USER NOT FOUND YA M3LM 🪽"
            })
        }
        res.json(founduser)
    })
})

app.patch("/user/:id", (req, res) => {
    const { id } = req.params;
    const { name, age, email } = req.body;
    fs.readFile("./user.json", "utf-8", (error, data) => {
        if (error) {
            console.log(`error is ${error.message}`);
            return;
        }
        const user = JSON.parse(data);
        const index = user.findIndex((user) => {
            return user.id == id;
        })
        if (index == -1) {
            return res.status(404).json({
                message: "USER NOT FOUND"
            })
        }
        user[index].name = name;
        user[index].age = age;
        user[index].email = email;
        fs.writeFile("./user.json", JSON.stringify(user), (error) => {
            if (error) {
                console.log(error.message);
                return;
            }
            res.status(200).json({

                message: "Done",

            });
        }
        )
    });

});

app.delete("/user/:id", (req, res) => {
    const { id } = req.params;
    fs.readFile("./user.json", "utf-8", (error, data) => {
        if (error) {
            console.log(error.message);
            return;
        }
        const user = JSON.parse(data);

        const index = user.findIndex((user) => {
            return user.id == id;
        });
        if (index == -1) {
            return res.status(404).json({
                message: "USER NOT FOUND YA M3LM 🪽"
            })
        }
        user.splice(index, 1);
        fs.writeFile("./user.json", JSON.stringify(user), (error) => {
            if (error) {
                console.log(error.message);
                return;
            }
            res.status(200).json({

                message: "User has been deleted successfully",

            });
        }
        )
    })
})

// app.post("/auth/signup" , (req , res , next)=>{
//     res.status(201).json({message: "done"})
// })

// app.get("/users" , (req , res , next)=>{
//     res.json({message: "user page"})
// })
