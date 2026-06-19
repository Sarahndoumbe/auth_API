dotenv = require("dotenv");
dotenv.config();


const express = require("express");
const cors = require("cors");

require('dotenv').config({path : './config/.env'});
const connectDB = require("./config/db");


const app = express();
const auth = require("./middleware/auth.middleware");

connectDB();

// Middleware d'authentification
app.use(cors());
app.use(express.json());
//app.use(auth);

//routes
app.use(
    "/api/auth",
    require("./routes/auth.routes")
);


const PORT = process.env.PORT || 5000;

// Demarrage du serveur
app.listen(PORT, () => {
    console.log(
        `Serveur démarré sur le port ${PORT}`
    );
});


//route protegee
app.get(
    "/profile",
    auth,
    (req, res) => {

        res.json({
            message: "Accès autorisé",
            userId: req.user.id
        });

    }
);