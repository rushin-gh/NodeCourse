const adminAuth = (req, res, next) => {
    console.log('Admin auth');
    const token = req.headers.token;
    if (req.path.toUpperCase() == '/GetAllUsers'.toUpperCase()) {
        next();
    } else if (token != "123") {
        console.log('Auth failed')
        res.status(401).send('Unauthorised');
    } else {
        console.log('Auth successful');
        next();
    }
}

module.exports = {
    adminAuth
}