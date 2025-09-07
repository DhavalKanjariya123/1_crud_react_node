const express = require("express");

const router = express.Router();

const db = require(".././database/db");

router.get("/", (req, res) => {
    db.query("SELECT * FROM task_list", (err, data) => {
        return res.json(data);
    });
})

router.get("/update/:id", (req, res) => {
    const id = req.params.id
    db.query("SELECT * FROM task_list WHERE id=?", [id], (err, data) => {
        return res.json(data[0]);
    });
})

router.post("/create", (req, res) => {
    const values = [
        req.body.task_name
    ]
    db.query("INSERT INTO `task_list`(`task_name`) VALUES (?)", [values], (err, data) => {
        return res.json("created");
    });
})

router.put("/update/:id", (req, res) => {
    const id = req.params.id;
    const values = [
        req.body.task_name
    ]
    db.query("UPDATE `task_list` SET `task_name`=? WHERE id=?", [...values, id], (err, data) => {
        return res.json("updated");
    })
})

router.delete("/delete/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM `task_list` WHERE id=?", [id], (err, data) => {
        return res.json("deleted");
    })
})

module.exports = router;