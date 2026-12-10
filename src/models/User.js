const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { ROLES } = require("../config/roles");

const userSchema = new mongoose.Schema({
    name: {type: String, required: [true, 'Name is required'], trim: true},
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Email is not valid']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters'],
        select: false
    },
    role: {
        type: String,
        enum: {values: ROLES, message: '{VALUE} is not a valid role'},
        default: 'user'
    },
    isActive: {
        type: Boolean,
        default: true //admins can set this to false to block an account
    }
},
{ timestamps: true});

userSchema.pre("save", async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function (candPassword) {
    return bcrypt.compare(candPassword, this.password);
};

userSchema.set('toJSON', {
    transform(doc, ret){
        delete ret.password;
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model("User", userSchema);