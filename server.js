const express = require('express');
const sequelize = require("./database/database");
const PORT = process.env.PORT;
const studentRouter = require('./routes/studentRouter');
const gradeRouter = require("./routes/gradeRouter")


const app = express();
app.use(express.json());

app.use(studentRouter);
app.use(gradeRouter);

const startServer = async ()=>{
try {
  await sequelize.authenticate();
  console.log('Database connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error.message);
}}

startServer()



app.listen(PORT, ()=> {
    console.log(`Server is running on PORT: ${PORT}`);
    
})