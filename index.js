const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    fs.readdir(`./files`, (err, files) => {
          console.log(files);
          res.render("index",{files:files});
    });
     
});
app.post('/create', (req, res) => {
    const fileName = req.body.title.split(" ").join("-");

    fs.writeFile(`./files/${fileName}.txt`, req.body.details, (err) => {
        if (err) {
            console.log(err);
            res.send("Error creating file");
        } else {
            console.log("File created successfully");
            res.redirect("/");
        }
    });
});
app.listen(3000, () => {
    console.log('Example app listening on port 3000!');
});


