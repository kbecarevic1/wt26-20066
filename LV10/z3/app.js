const express = require("express");
const Sequelize = require("sequelize");
const sequelize = require("../db");

const STANJA = ["dostupna", "zauzeta", "naServisu"];

const DOZVOLJENO = {
    dostupna: ["zauzeta", "naServisu"],
    zauzeta: ["dostupna"],
    naServisu: ["dostupna"]
};

const Oprema = sequelize.define("oprema", {
    naziv: { type: Sequelize.STRING, allowNull: false },
    stanje: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: { isIn: { args: [STANJA], msg: "Neispravno stanje" } }
    }
}, { tableName: "oprema", timestamps: false });

const app = express();
app.use(express.json());

app.put("/oprema/:id/stanje", async function(req, res) {
    const novoStanje = req.body.stanje;

    if (!STANJA.includes(novoStanje)) {
        return res.status(400).json({ poruka: "Neispravno stanje" });
    }

    try {
        const oprema = await Oprema.findByPk(req.params.id);
        if (!oprema) return res.status(404).json({ poruka: "Oprema ne postoji" });

        if (!DOZVOLJENO[oprema.stanje].includes(novoStanje)) {
            return res.status(409).json({
                poruka: "Promjena iz stanja " + oprema.stanje + " u " + novoStanje + " nije dozvoljena"
            });
        }

        oprema.stanje = novoStanje;
        await oprema.save();
        res.json(oprema);
    } catch (e) {
        res.status(500).json({ poruka: "Greška na serveru" });
    }
});

sequelize.sync({ force: true }).then(async function() {
    await Oprema.bulkCreate([
        { naziv: "Projektor", stanje: "dostupna" },
        { naziv: "Laptop", stanje: "zauzeta" },
        { naziv: "Kamera", stanje: "naServisu" }
    ]);
    app.listen(3000);
});
