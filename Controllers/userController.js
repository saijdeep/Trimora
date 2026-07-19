require("dotenv").config();
const crypto = require("crypto");
const User = require("../Models/User");
const bcrypt = require("bcryptjs");
const {generateToken} = require("../Utils/token");
const {transporter} = require("../Utils/mail");
const logger = require("../Utils/logger");

const maskEmail = (email) => {
    const [localPart, domain] = email.split("@");
    return `${localPart.slice(0, 2)}***@${domain}`;
};

const handleUserRegister = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        if (!name || !email || !password) {
            return res.status(400).render("register", {error: "all feilds are required"});
        }

        const existingUser = await User.findOne({email});
        if (existingUser) {
            return res.status(409).render("register", {error: "email already exists"});
        }

        const salt = await bcrypt.genSalt(10);
        const hash = bcrypt.hashSync(password, salt);
        const newUser = await User.create({
            name,
            email,
            password: hash,
            profile: req.file ? `/uploads/${req.file.filename}` : undefined
        });

        if (!newUser) {
            return res.status(500).render("register", {error: "something went wrong"});
        }

        return res.status(201).render("login", {data: "account created successfully please login"});
    } catch (error) {
        console.error(error);
        return res.status(500).render("register", {error: "something went wrong please try again..."});
    }
};

const handleUserLogin = async (req, res) => {
    try {
        const {email, password} = req.body;
        logger.info(`${email} has logged in at ${new Date(Date.now())}`);
        if (!email || !password) {
            return res.status(400).render("login", {error: "all feilds are required"});
        }

        const existingUser = await User.findOne({email});
        if (!existingUser) {
            return res.status(404).render("login", {error: "Email is incorrect"});
        }

        const validatePassword = bcrypt.compareSync(password, existingUser.password);
        if (!validatePassword) {
            return res.status(400).render("login", {error: "password is incorrect"});
        }

        const uuid = await generateToken(existingUser);
        res.cookie("uuid", uuid);
        if (existingUser.role === "ADMIN") {
            return res.status(200).redirect("/admin");
        }
        return res.status(200).redirect("/");
    } catch (error) {
        console.log(error);
        return res.status(500).render("login", {error: "something went wrong"});
    }
};

const handleUserLogout = (req, res) => {
    res.clearCookie("uuid");
    return res.redirect("/login");
};

const handleForgotPassword = async (req, res) => {
    try {
        const {email} = req.body;
        if (!email) {
            return res.status(400).render("forgot-password", {error: "email is required"});
        }

        const user = await User.findOne({email});
        if (!user) {
            return res.render("forgot-password", {data: "If an account exists for that email, a reset link has been sent."});
        }

        const resetToken = crypto.randomBytes(32).toString("hex");
        user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;
        await user.save();

        const resetUrl = `${req.protocol}://${req.get("host")}/reset-password/${resetToken}`;
        await transporter.sendMail({
            from: process.env.BREVO_SENDER_EMAIL,
            to: user.email,
            subject: "Reset your Trimora password",
            text: `Reset your Trimora password by opening this link: ${resetUrl}. This link expires in 15 minutes.`
        });

        logger.info({event: "password_reset_email_accepted", recipient: maskEmail(user.email)});
        return res.render("forgot-password", {data: "If an account exists for that email, a reset link has been sent."});
    } catch (error) {
        console.error(error);
        logger.error({event: "password_reset_email_failed", code: error.code, responseCode: error.responseCode, message: error.message});
        return res.status(500).render("forgot-password", {error: "Unable to send a reset email. Please try again later."});
    }
};

const handleResetPassword = async (req, res) => {
    try {
        const {password} = req.body;
        if (!password) {
            return res.status(400).render("reset-password", {token: req.params.token, error: "password is required"});
        }

        const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: {$gt: Date.now()}
        });

        if (!user) {
            return res.status(400).render("forgot-password", {error: "This reset link is invalid or has expired."});
        }

        const salt = await bcrypt.genSalt(10);
        user.password = bcrypt.hashSync(password, salt);
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();

        return res.render("login", {data: "password reset successfully please login"});
    } catch (error) {
        console.error(error);
        return res.status(500).render("reset-password", {token: req.params.token, error: "something went wrong please try again"});
    }
};

module.exports = {handleUserLogin, handleUserLogout, handleUserRegister, handleForgotPassword, handleResetPassword};
