const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('User server is available!');
});

const users = [
  { id: 1, name: "Rafiul Talukder", email: "rafiul@example.com", age: 22, phone: "+8801712345678" },
  { id: 2, name: "Fatima Rahman", email: "fatima@example.com", age: 25, phone: "+8801723456789" },
  { id: 3, name: "Imran Hossain", email: "imran@example.com", age: 28, phone: "+8801734567890" },
  { id: 4, name: "Nusrat Jahan", email: "nusrat@example.com", age: 30, phone: "+8801745678901" },
  { id: 5, name: "Sajib Ahmed", email: "sajib@example.com", age: 26, phone: "+8801756789012" }
];

app.get('/users', (req, res) => {
    res.send(users);
});

app.post('/users', (req, res) => {
   console.log('Post mathod called', req.body);
   const newUser = req.body;
   newUser.id = users.length + 1;
   users.push(newUser);
   res.send(newUser);
});



app.listen(port, () => {
    console.log(`User server started on port: ${port}`);
});