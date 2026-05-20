"{\"text\": \"This JSON represents the structure and code for an Express.js server with CRUD operations for a 'users' resource. It's designed for modularity, error handling, and scalability. Remember to install the required packages using `npm install express body-parser mongoose` before running.\", \"fileTree\": {\"app.js\": {\"file\": {\"contents\": \"const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const userRoutes = require('./routes/users'); // Import user routes
const app = express();
const port = process.env.PORT || 3000;
// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// Connect to MongoDB
const dbURI = 'mongodb://localhost:27017/mydb'; // Replace with your DB URI
mongoose.connect(dbURI, {
useNewUrlParser: true,
useUnifiedTopology: true
})
.then(() => {
console.log('Connected to MongoDB');
app.listen(port, () => console.log(`Server started on port ${port}`));
})
.catch((err) => {
console.error('Failed to connect to MongoDB:', err);
});
// Use user routes
app.use('/api/users', userRoutes);\"}}, \"routes/users.js\": {\"file\": {\"contents\": \"const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import User model
// Create a new user
router.post('/', async (req, res) => {
try {
const newUser = new User(req.body);
await newUser.save();
res.status(201).json(newUser);
} catch (err) {
res.status(500).json({ message: err.message });
}
});
// Get all users
router.get('/', async (req, res) => {
try {
const users = await User.find();
res.json(users);
} catch (err) {
res.status(500).json({ message: err.message });
}
});
// Get a single user by ID
router.get('/:id', getUser, (req, res) => {
res.json(res.user);
});
// Update a user by ID
router.patch('/:id', getUser, async (req, res) => {
try {
Object.keys(req.body).forEach((key) => {
res.user[key] = req.body[key];
});
await res.user.save();
res.json(res.user);
} catch (err) {
res.status(500).json({ message: err.message });
}
});
// Delete a user by ID
router.delete('/:id', getUser, async (req, res) => {
try {
await res.user.remove();
res.json({ message: 'User deleted' });
} catch (err) {
res.status(500).json({ message: err.message });
}
});
// Middleware function to get a single user by ID
async function getUser(req, res, next) {
try {
const user = await User.findById(req.params.id);
if (user == null) {
return res.status(404).json({ message: 'Cannot find user' });
}
res.user = user;
next();
} catch (err) {
return res.status(500).json({ message: err.message });
}
}
module.exports = router;\"}}, \"models/User.js\": {\"file\": {\"contents\": \"const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
// Add other fields as needed
});
module.exports = mongoose.model('User', userSchema);\"}}, \"package.json\": {\"file\": {\"contents\": \"{
\\\"name\\\": \\\"crud-express-server\\\",
\\\"version\\\": \\\"1.0.0\\\",
\\\"description\\\": \\\"Express.js server with CRUD operations\\\",
\\\"main\\\": \\\"app.js\\\",
\\\"scripts\\\": {
\\\"start\\\": \\\"node app.js\\\"
},
\\\"author\\\": \\\"\\\",
\\\"license\\\": \\\"ISC\\\",
\\\"dependencies\\\": {
\\\"body-parser\\\": \\\"^1.20.2\\\",
\\\"express\\\": \\\"^4.18.2\\\",
\\\"mongoose\\\": \\\"^7.0.3\\\"
}
}\"}}}}"
