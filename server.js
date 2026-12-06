// Startar Biljettkollen. Själva tjänsten ligger i app.js, så att testerna kan använda den utan att starta den här filen.

const app = require('./app');

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => console.log(`Biljettkollen lyssnar på port ${PORT}`));
