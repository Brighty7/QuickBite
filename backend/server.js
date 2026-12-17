
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error("JWT_SECRET is missing in .env");
  process.exit(1);
}

// ======================================
// FOOD DATABASE
// ======================================

// IMPORTANT:
// Paste your existing complete 45-food array here.
// Keep the same variable name: foods.

const foods = [
  // Paste your existing 45 food objects here.
];

// ======================================
// MONGODB CONNECTION
// ======================================

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully!"))
  .catch((error) =>
    console.error("MongoDB connection error:", error.message)
  );

// ======================================
// USER MODEL
// ======================================

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: { type: String, default: "" },
  password: { type: String, required: true },
  address: {
    street: { type: String, default: "" },
    city: { type: String, default: "" },
    pincode: { type: String, default: "" }
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// ======================================
// ORDER MODEL
// ======================================

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  items: { type: Array, required: true },
  total: { type: Number, required: true },
  customer: { type: String, required: true },
  phone: { type: String, required: true },
  deliveryAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true }
  },
  status: { type: String, default: "Order Placed" },
  date: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", orderSchema);

// ======================================
// AUTHENTICATION MIDDLEWARE
// ======================================

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Please login first."
    });
  }

  jwt.verify(token, JWT_SECRET, (error, user) => {
    if (error) {
      return res.status(403).json({
        success: false,
        message: "Invalid or expired login. Please login again."
      });
    }

    req.user = user;
    next();
  });
}

// ======================================
// REGISTER
// ======================================

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters."
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword
    });

    const token = jwt.sign(
      { id: user._id },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      success: true,
      message: "Registration successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ======================================
// LOGIN
// ======================================

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password."
      });
    }

    const token = jwt.sign(
      { id: user._id },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ======================================
// GET USER PROFILE
// ======================================

app.get("/api/auth/me", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    res.json({ success: true, user });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ======================================
// UPDATE USER DETAILS AND ADDRESS
// ======================================

app.put("/api/auth/profile", authenticateToken, async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        ...(name !== undefined && { name }),
        ...(phone !== undefined && { phone }),
        ...(address !== undefined && { address })
      },
      { new: true, runValidators: true }
    ).select("-password");

    res.json({
      success: true,
      message: "Profile updated successfully!",
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ======================================
// GET ALL FOODS
// ======================================

app.get("/api/foods", (req, res) => {
  res.json({
    success: true,
    foods
  });
});

// ======================================
// GET FOOD BY ID
// ======================================

app.get("/api/foods/:id", (req, res) => {
  const food = foods.find(
    item => item.id === Number(req.params.id)
  );

  if (!food) {
    return res.status(404).json({
      success: false,
      message: "Food not found."
    });
  }

  res.json({ success: true, food });
});

// ======================================
// GET FOODS BY CATEGORY
// ======================================

app.get("/api/category/:category", (req, res) => {
  const category = req.params.category.toLowerCase();

  const filteredFoods = foods.filter(
    item => item.category.toLowerCase() === category
  );

  res.json({
    success: true,
    foods: filteredFoods
  });
});

// ======================================
// PLACE ORDER
// ======================================

app.post("/api/orders", authenticateToken, async (req, res) => {
  try {
    const { items, customer, phone, deliveryAddress } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty."
      });
    }

    if (
      !customer ||
      !phone ||
      !deliveryAddress?.street ||
      !deliveryAddress?.city ||
      !deliveryAddress?.pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete delivery details."
      });
    }

    let total = 0;
    const verifiedItems = [];

    for (const item of items) {
      const food = foods.find(
        product => product.id === Number(item.id)
      );

      const quantity = Number(item.quantity);

      if (!food || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        return res.status(400).json({
          success: false,
          message: "Invalid food item or quantity."
        });
      }

      total += food.price * quantity;

      verifiedItems.push({
        id: food.id,
        name: food.name,
        price: food.price,
        quantity
      });
    }

    const order = await Order.create({
      user: req.user.id,
      items: verifiedItems,
      total,
      customer,
      phone,
      deliveryAddress
    });

    res.status(201).json({
      success: true,
      message: "Your QuickBite order has been placed!",
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ======================================
// GET MY ORDERS
// ======================================

app.get("/api/orders/my", authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id
    }).sort({ date: -1 });

    res.json({
      success: true,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ======================================
// HEALTH CHECK
// ======================================

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "QuickBite backend is running!"
  });
});

// ======================================
// START SERVER
// ======================================

app.listen(PORT, () => {
  console.log(`QuickBite server running on port ${PORT}`);
});
