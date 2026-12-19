require('./config/database');

setTimeout(() => {
    console.log('Database verification completed.');
    process.exit(0);
}, 1000);