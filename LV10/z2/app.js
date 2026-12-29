const express = require("express");
const path = require("path");
const Sequelize = require("sequelize");
const sequelize = require("../db");

const Prijava = sequelize.define("prijava", {
    naziv: { type: Sequelize.STRING, allowNull: false },
    kontakt: { type: Sequelize.STRING, allowNull: false },
    internaNapomena: Sequelize.STRING
}, { tableName: "prijave", timestamps: false });

const app = express();
app.use(express.static(path.join(__dirname, "public")));

app.get("/prijave", async function(req, res) {
    try {
        const prijave = await Prijava.findAll({ attributes: ["id", "naziv"] });
        res.json(prijave);
    } catch (e) {
        res.status(500).json({ poruka: "Greška na serveru" });
    }
});

app.get("/prijave/:id", async function(req, res) {
    try {
        const prijava = await Prijava.findByPk(req.params.id, { attributes: ["id", "naziv"] });
        if (!prijava) return res.status(404).json({ poruka: "Prijava ne postoji" });
        res.json(prijava);
    } catch (e) {
        res.status(500).json({ poruka: "Greška na serveru" });
    }
});

sequelize.sync({ force: true }).then(async function() {
    await Prijava.bulkCreate([
        { naziv: "Radionica programiranja", kontakt: "amar@mail.com", internaNapomena: "Kasni sa uplatom" },
        { naziv: "Kurs fotografije", kontakt: "lejla@mail.com", internaNapomena: "Trazi popust" },
        { naziv: "Sahovski turnir", kontakt: "haris@mail.com", internaNapomena: "Provjeriti clanarinu" }
    ]);
    app.listen(3000);
});
