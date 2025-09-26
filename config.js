module.exports = {
    // MongoDB connection string
    dbURI: "mongodb://127.0.0.1:27017/online-quiz-maker",

    // JWT secret key for user authentication (if you use JWT)
    jwtSecret: "yourSecretKeyHere",

    // Server port
    port: process.env.PORT || 3000
};
