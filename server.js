const app = require('./app');
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Student Management System `);
    console.log(`Server is running on port ${PORT}`);
})