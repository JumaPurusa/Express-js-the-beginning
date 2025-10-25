import colors from 'colors';


const methodColors = {
    POST: 'blue',
    GET: 'green',
    PUT: 'yellow',
    DELETE: 'red'
};

const logger = (req, res, next) => {

    
    const color = methodColors[req.method ] || colors.white;

    console.log (`${req.method} ${req.protocol}://${req.get('host')}${req.originalUrl}`[color]); 

    next();
}

export default logger;
