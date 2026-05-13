const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize SQLite DB
const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'), (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Create Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL
        )`);

        // Create Products Table
        db.run(`CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            image TEXT,
            category TEXT,
            farmer TEXT,
            phone TEXT,
            stock INTEGER,
            description TEXT
        )`, () => {
            // Seed products if empty
            db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
                if (row.count === 0) {
                    const seedProducts = [
                        { name: "Tomatoes", price: 40, image: "https://www.almanac.com/sites/default/files/image_nodes/tomatoes_helios4eos_gettyimages-edit.jpeg", category: "vegetables", farmer: "Rajesh Kumar", phone: "9876543210", stock: 50, description: "Fresh red tomatoes" },
                        { name: "Apples", price: 80, image: "https://images2.alphacoders.com/719/thumb-1920-719435.jpg", category: "fruits", farmer: "Priya Sharma", phone: "9876543211", stock: 30, description: "Juicy red apples" },
                        { name: "Guava", price: 90, image: "https://th.bing.com/th/id/OIP.2f4JYCyah-Rcy1hdsdo9XAHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", category: "fruits", farmer: "Priya Sharma", phone: "9876543211", stock: 45, description: "Fresh green guava" },
                        { name: "Wheat", price: 85, image: "https://cdn.britannica.com/80/157180-050-7B906E02/Heads-wheat-grains.jpg", category: "grains", farmer: "Sunita Patel", phone: "9876543213", stock: 75, description: "Organic wheat grains" },
                        { name: "Potatoes", price: 25, image: "https://cdn.pixabay.com/photo/2016/08/11/08/43/potatoes-1585060_1280.jpg", category: "vegetables", farmer: "Rajesh Kumar", phone: "9876543210", stock: 80, description: "Fresh potatoes" },
                        { name: "Bananas", price: 45, image: "https://tse4.mm.bing.net/th/id/OIP.5_2DBg--LsqXsxBM8P9NrwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", category: "fruits", farmer: "Priya Sharma", phone: "9876543211", stock: 60, description: "Sweet bananas" },
                        { name: "Onions", price: 20, image: " https://tse3.mm.bing.net/th/id/OIP.nlu81n6rinXkwCxmE3ZsjAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3", category: "vegetables", farmer: "Vikram Rao", phone: "9876543214", stock: 90, description: "Red onions" },
                        { name: "Carrots", price: 35, image: "https://img.freepik.com/premium-photo/heap-carrots-vegetable-isolated-white-background_1028938-110800.jpg", category: "vegetables", farmer: "Meera Jain", phone: "9876543215", stock: 70, description: "Fresh carrots" },
                        { name: "Cabbage", price: 28, image: " https://static.vecteezy.com/system/resources/thumbnails/001/738/546/small_2x/cabbage-in-a-basket-on-a-wooden-table-free-photo.jpg", category: "vegetables", farmer: "Vikram Rao", phone: "9876543214", stock: 35, description: "Fresh cabbage" },
                        { name: "Spinach", price: 20, image: " https://img.freepik.com/premium-photo/highquality-organic-spinach-bundle-professional-product-photography-backgrounds-textures_349618-32391.jpg?w=1380", category: "vegetables", farmer: "Anita Gupta", phone: "9876543216", stock: 45, description: "Fresh green spinach" },
                        { name: "Mangoes", price: 120, image: " https://static.vecteezy.com/system/resources/thumbnails/003/933/011/small_2x/fresh-mango-fruit-free-photo.jpg", category: "fruits", farmer: "Rajesh Kumar", phone: "9876543210", stock: 25, description: "Sweet Alphonso mangoes" },
                        { name: "Oranges", price: 55, image: " https://cdn.pixabay.com/photo/2023/05/07/01/11/orange-7975373_1280.jpg", category: "fruits", farmer: "Priya Sharma", phone: "9876543211", stock: 40, description: "Juicy oranges" },
                        { name: "Grapes", price: 90, image: " https://5.imimg.com/data5/SELLER/Default/2025/3/497296003/VO/CL/ME/241025270/grapes-1000x1000.jpg", category: "fruits", farmer: "Sunita Patel", phone: "9876543213", stock: 50, description: "Seedless grapes" },
                        { name: "Cauliflower", price: 32, image: " https://th.bing.com/th/id/OIP.IoGVtyNEwJVNfCsVE3N-7QHaE6?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", category: "vegetables", farmer: "Meera Jain", phone: "9876543215", stock: 40, description: "Fresh cauliflower" },
                        { name: "Brown Rice", price: 75, image: "https://tse2.mm.bing.net/th/id/OIP.fTDGE6ozR5-VLz2n_-9XYgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", category: "rice", farmer: "Amit Singh", phone: "9876543212", stock: 80, description: "Organic brown rice" },
                        { name: "Corn", price: 22, image: "  https://static.vecteezy.com/system/resources/previews/030/636/957/non_2x/corn-image-hd-free-photo.jpg", category: "vegetables", farmer: "Anita Gupta", phone: "9876543216", stock: 55, description: "Sweet corn" },
                        { name: "Pineapple", price: 65, image: "  https://tse3.mm.bing.net/th/id/OIP.XlF-UXkfEiX79yBwfHEl4AHaE9?rs=1&pid=ImgDetMain&o=7&rm=3", category: "fruits", farmer: "Priya Sharma", phone: "9876543211", stock: 20, description: "Fresh pineapple" },
                        { name: "Capsicum", price: 60, image: "https://tse3.mm.bing.net/th/id/OIP.4eOhUsPuDthMIfBWb1smyAHaE9?rs=1&pid=ImgDetMain&o=7&rm=3", category: "vegetables", farmer: "Anita Gupta", phone: "9876543216", stock: 35, description: "Green capsicum" },
                        { name: "Brinjal", price: 38, image: "https://5.imimg.com/data5/SELLER/Default/2021/1/HF/YX/YE/10240543/organic-brinjal-1000x1000.jpg", category: "vegetables", farmer: "Vikram Rao", phone: "9876543214", stock: 48, description: "Purple brinjal" },
                        { name: "Pomegranate", price: 110, image: " https://static.vecteezy.com/system/resources/previews/002/158/926/original/top-view-of-pomegranate-fruit-free-photo.jpg", category: "fruits", farmer: "Rajesh Kumar", phone: "9876543210", stock: 30, description: "Sweet pomegranate" }
                    ];
                    
                    const stmt = db.prepare("INSERT INTO products (name, price, image, category, farmer, phone, stock, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
                    seedProducts.forEach(p => {
                        stmt.run(p.name, p.price, p.image, p.category, p.farmer, p.phone, p.stock, p.description);
                    });
                    stmt.finalize();
                    console.log('Seeded initial products to SQLite DB');
                }
            });
        });

        // Create Orders Table
        db.run(`CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER,
            total REAL,
            address TEXT,
            items TEXT,
            date TEXT
        )`);
    }
});

// --- API ROUTES ---

// 1. Auth Routes
app.post('/api/signup', (req, res) => {
    const { name, email, password, role } = req.body;
    db.run("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", [name, email, password, role], function(err) {
        if (err) {
            // Error, likely a UNIQUE constraint failure on email
            return res.status(400).json({ error: 'User already exists or invalid data' });
        }
        res.status(201).json({ id: this.lastID, name, email, role });
    });
});

app.post('/api/login', (req, res) => {
    const { email, password, role } = req.body;
    db.get("SELECT id, name, email, role FROM users WHERE email = ? AND password = ? AND role = ?", [email, password, role], (err, user) => {
        if (err || !user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        res.json(user);
    });
});

// 2. Product Routes
app.get('/api/products', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/products', (req, res) => {
    const { name, price, image, category, farmer, phone, stock, description } = req.body;
    db.run("INSERT INTO products (name, price, image, category, farmer, phone, stock, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", 
    [name, price, image, category, farmer, phone, stock, description], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID, ...req.body });
    });
});

app.put('/api/products/:id', (req, res) => {
    const { name, price, image, category, stock, phone, description } = req.body;
    db.run("UPDATE products SET name=?, price=?, image=?, category=?, stock=?, phone=?, description=? WHERE id=?", 
    [name, price, image, category, stock, phone, description, req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

app.delete('/api/products/:id', (req, res) => {
    db.run("DELETE FROM products WHERE id=?", req.params.id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

// 3. Order Routes
app.post('/api/orders', (req, res) => {
    const { userId, total, address, items, date } = req.body;
    db.run("INSERT INTO orders (userId, total, address, items, date) VALUES (?, ?, ?, ?, ?)", 
    [userId, total, address, JSON.stringify(items), date], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID });
    });
});

app.get('/api/orders/:userId', (req, res) => {
    db.all("SELECT * FROM orders WHERE userId=?", req.params.userId, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        const orders = rows.map(r => ({ ...r, items: JSON.parse(r.items) }));
        res.json(orders);
    });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
