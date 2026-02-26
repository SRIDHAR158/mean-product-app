require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
''
// MongoDB Connection using .env
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('DB Error:', err));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));