const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email"],
            index: true,
        },

        passwordHash: {
            type: String,
            required: true,
            select: false,
        },

        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 80,
        },
    },
    {
        timestamps: true,
    }
);

// Static method to hash password
userSchema.statics.hashPassword = async function (plain) {
    return bcrypt.hash(plain, 12);
};

// Instance method to compare password
userSchema.methods.comparePassword = async function (plain) {
    return bcrypt.compare(plain, this.passwordHash);
};

// Remove sensitive fields from JSON response
userSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.passwordHash;
    delete obj.__v;
    return obj;
};

module.exports = mongoose.model("User", userSchema);