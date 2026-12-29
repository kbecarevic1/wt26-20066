const express = require("express");
const { Sequelize, Op } = require("sequelize");
const sequelize = require("../db");

const Artikal = sequelize.define("artikal", {
    naziv: { type: Sequelize.STRING, allowNull: false },
    kolicina: { type: Sequelize.INTEGER, allowNull: false, validate: { min: 0 } }
}, { tableName: "artikli", timestamps: false });

const app = express();
app.use(express.json());

app.get("/artikal/:id", async function(req, res) {
    try {
        const artikal = await Artikal.findByPk(req.params.id);
        if (!artikal) return res.status(404).json({ poruka: "Artikal ne postoji" });
        res.json(artikal);
    } catch (e) {
        res.status(500).json({ poruka: "Greška na serveru" });
    }
});

app.post("/izdaj", async function(req, res) {
    const id = Number(req.body.id);
    const kolicina = req.body.kolicina;

    if (!Number.isInteger(kolicina) || kolicina <= 0) {
        return res.status(400).json({ poruka: "Količina mora biti pozitivan cijeli broj" });
    }

    try {
        const artikal = await Artikal.findByPk(id);
        if (!artikal) return res.status(404).json({ poruka: "Artikal ne postoji" });

        const [promijenjeno] = await Artikal.update(
            { kolicina: Sequelize.literal("kolicina - " + kolicina) },
            { where: { id: id, kolicina: { [Op.gte]: kolicina } } }
        );

        if (promijenjeno === 0) {
            return res.status(409).json({ poruka: "Nema dovoljno artikala na zalihama" });
        }
        res.json({ poruka: "Artikal uspješno izdan" });
    } catch (e) {
        res.status(500).json({ poruka: "Greška na serveru" });
    }
});

sequelize.sync({ force: true }).then(async function() {
    await Artikal.bulkCreate([
        { naziv: "Olovka", kolicina: 50 },
        { naziv: "Sveska", kolicina: 20 },
        { naziv: "Gumica", kolicina: 10 },
        { naziv: "Lenjir", kolicina: 0 }
    ]);
    app.listen(3000);
});
