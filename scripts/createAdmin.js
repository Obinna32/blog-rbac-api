// Usage: npm run create-admin -- "Ada Admin" ada@exampl.com password123

require('dotenv').config();
const mongoose = require("mongoose");
const User = require("../src/models/User");

async function main(){
    const [name, email, password] = process.argv.slice(2); //the words typed after script name

    if (!name || !email || !password){
        console.log("Usage: npm run create-admin -- 'Full Name' email password");
        process.exit(1);
    }

    await mongoose.connect(process.env.MONGODB_URI);

    const existing = await User.findOne({ email: email.toLowerCase() });

    if (existing){
        //Promote an existing account (password unchanged)
        existing.role = "admin";
        existing.isActive = true;
        await existing.save();
        console.log(`${existing.email} is now an admin`);
    } else {
        await User.create({ name, email, password, role: 'admin'});
        console.log(`Admin ${email} created`);
    }

    await mongoose.disconnect();
}

main().catch((err) => {
    console.error('Error:'. err.message);
    process.exit(1);
});