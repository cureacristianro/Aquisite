const PORT = 8000
const express = require('express')
const { MongoClient } = require('mongodb')
const { v4: uuidv4 } = require('uuid')
const jwt = require('jsonwebtoken')
const cors = require('cors')
const bcrypt = require('bcrypt')
require('dotenv').config()

// Replace with your own MongoDB URI
const uri = process.env.MONGO_URI || 'mongodb+srv://cureacristian:auction1234@cluster0.6oy1srp.mongodb.net/?appName=Cluster0'

const app = express()
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))
app.use(express.json())

app.get('/', (req, res) => res.json('Aquisite API running'))

// ─── AUTH ────────────────────────────────────────────────────────────────────

app.post('/signup', async (req, res) => {
    const client = new MongoClient(uri)
    const { email, password } = req.body
    const generatedUserId = uuidv4()
    const hashedPassword = await bcrypt.hash(password, 10)
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const existingUser = await users.findOne({ email })
        if (existingUser) return res.status(409).send('User already exists. Please login')
        const sanitizedEmail = email.toLowerCase()
        const data = { user_id: generatedUserId, email: sanitizedEmail, hashed_password: hashedPassword, user_name: '', phone: '', address: '', about: '', profileImage: '', products: [] }
        const insertedUser = await users.insertOne(data)
        const token = jwt.sign(insertedUser, sanitizedEmail, { expiresIn: 60 * 24 })
        res.status(201).json({ token, userId: generatedUserId })
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

app.post('/login', async (req, res) => {
    const client = new MongoClient(uri)
    const { email, password } = req.body
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const user = await users.findOne({ email })
        if (!user) return res.status(400).json('Invalid Credentials')
        const correctPassword = await bcrypt.compare(password, user.hashed_password)
        if (user && correctPassword) {
            const token = jwt.sign(user, email, { expiresIn: 60 * 24 })
            return res.status(201).json({ token, userId: user.user_id })
        }
        return res.status(400).json('Invalid Credentials')
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

app.post('/logout', (req, res) => {
    res.clearCookie('UserId', { httpOnly: true, sameSite: 'lax' })
    res.clearCookie('AuthToken', { httpOnly: true, sameSite: 'lax' })
    return res.status(200).json({ message: 'Logged out' })
})

// ─── USERS ───────────────────────────────────────────────────────────────────

app.get('/user', async (req, res) => {
    const client = new MongoClient(uri)
    const userId = req.query.userId
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const user = await users.findOne({ user_id: userId })
        res.send(user)
    } finally {
        await client.close()
    }
})

app.put('/user', async (req, res) => {
    const client = new MongoClient(uri)
    const formData = req.body.formData
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const query = { user_id: formData.user_id }
        const updateDocument = {
            $set: {
                user_name: formData.user_name,
                phone: formData.phone,
                address: formData.address,
                about: formData.about,
                profileImage: formData.profileImage,
                products: formData.products,
            },
        }
        const insertedUser = await users.updateOne(query, updateDocument)
        res.json(insertedUser)
    } finally {
        await client.close()
    }
})

app.get('/users', async (req, res) => {
    const client = new MongoClient(uri)
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const returnedUsers = await users.find().toArray()
        res.send(returnedUsers)
    } finally {
        await client.close()
    }
})

// ─── PRODUCTS ────────────────────────────────────────────────────────────────

app.post('/product', async (req, res) => {
    const client = new MongoClient(uri)
    const formData = req.body.formData
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const query = { user_id: formData.user_id }
        const generatedProductId = uuidv4()
        const newProduct = {
            product_id: generatedProductId,
            ownerId: formData.user_id,
            name: formData.name,
            category: formData.category,
            description: formData.description,
            location: formData.location,
            price: Number(formData.price),       // single fixed price (no auction)
            stock: Number(formData.stock) || 1,
            productImage: formData.productImage,
            createdAt: new Date(),
            sold: false
        }
        // First ensure products array exists on older user documents
        await users.updateOne(query, { $setOnInsert: { products: [] } }, { upsert: false })
        // Push the new product; if no document matched the user doesn't exist
        const result = await users.updateOne(query, { $push: { products: newProduct } })
        if (result.matchedCount === 0) {
            return res.status(404).json({ error: 'User not found. Please log out and log in again.' })
        }
        res.status(201).json({ product: newProduct })
    } catch (err) {
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

app.put('/product', async (req, res) => {
    const client = new MongoClient(uri)
    const { productId, userId, formData } = req.body
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        await users.updateOne(
            { user_id: userId, 'products.product_id': productId },
            { $set: { 'products.$': { ...formData, product_id: productId } } }
        )
        res.status(200).json({ message: 'Product updated' })
    } finally {
        await client.close()
    }
})

app.delete('/product', async (req, res) => {
    const client = new MongoClient(uri)
    const { productId, userId } = req.query
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        await users.updateOne(
            { user_id: userId },
            { $pull: { products: { product_id: productId } } }
        )
        res.status(200).json({ message: 'Product deleted' })
    } finally {
        await client.close()
    }
})

app.get('/product', async (req, res) => {
    const client = new MongoClient(uri)
    const productId = req.query.productId
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const result = await users.aggregate([
            { $unwind: '$products' },
            { $match: { 'products.product_id': productId } },
            { $replaceRoot: { newRoot: '$products' } }
        ]).toArray()
        if (result.length === 0) return res.status(404).json({ message: 'Product not found' })
        res.status(200).json(result[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

app.get('/products', async (req, res) => {
    const client = new MongoClient(uri)
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const products = await users.aggregate([
            { $unwind: '$products' },
            { $replaceRoot: { newRoot: '$products' } }
        ]).toArray()
        res.status(200).json(products)
    } catch (err) {
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

app.get('/my-products', async (req, res) => {
    const client = new MongoClient(uri)
    const userId = req.query.userId
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const userExists = await users.findOne({ user_id: userId })
        if (!userExists) return res.status(404).json({ message: 'User not found' })
        const products = await users.aggregate([
            { $match: { user_id: userId } },
            { $unwind: '$products' },
            { $replaceRoot: { newRoot: '$products' } }
        ]).toArray()
        res.status(200).json(products)
    } catch (err) {
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

// ─── CART & ORDERS ───────────────────────────────────────────────────────────

// Direct buy: marks product as sold and records the purchase
app.post('/buy', async (req, res) => {
    const client = new MongoClient(uri)
    const { productId, userId, quantity } = req.body
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const orders = client.db('aquisite').collection('orders')

        // find product across all users
        const ownerResult = await users.aggregate([
            { $unwind: '$products' },
            { $match: { 'products.product_id': productId } },
            { $project: { user_id: 1, product: '$products' } }
        ]).toArray()

        if (!ownerResult.length) return res.status(404).json({ message: 'Product not found' })

        const { product } = ownerResult[0]

        if (product.stock < (quantity || 1)) {
            return res.status(400).json({ message: 'Not enough stock' })
        }

        // Decrease stock
        await users.updateOne(
            { 'products.product_id': productId },
            { $inc: { 'products.$.stock': -(quantity || 1) } }
        )

        // Record order
        const order = {
            order_id: uuidv4(),
            buyerId: userId,
            productId,
            productName: product.name,
            productImage: product.productImage,
            price: product.price,
            quantity: quantity || 1,
            total: product.price * (quantity || 1),
            status: 'confirmed',
            createdAt: new Date()
        }
        await orders.insertOne(order)

        res.json({ message: 'Purchase successful', order })
    } catch (err) {
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

// Get order history for a user
app.get('/my-orders', async (req, res) => {
    const client = new MongoClient(uri)
    const { userId } = req.query
    try {
        await client.connect()
        const orders = client.db('aquisite').collection('orders')
        const userOrders = await orders.find({ buyerId: userId }).sort({ createdAt: -1 }).toArray()
        res.json(userOrders)
    } catch (err) {
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

// ─── STATS ───────────────────────────────────────────────────────────────────

app.get('/top-sellers', async (req, res) => {
    const client = new MongoClient(uri)
    try {
        await client.connect()
        const users = client.db('aquisite').collection('users')
        const topSellers = await users.aggregate([
            {
                $project: {
                    user_id: 1,
                    name: '$user_name',
                    profileImage: 1,
                    productsCount: { $size: { $ifNull: ['$products', []] } }
                }
            },
            { $sort: { productsCount: -1 } },
            { $limit: 3 }
        ]).toArray()
        res.json(topSellers)
    } catch (err) {
        res.status(500).json({ error: err.message })
    } finally {
        await client.close()
    }
})

app.listen(PORT, () => console.log(`Aquisite server running on port ${PORT}`))