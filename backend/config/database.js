
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../peoplehub.db');

const db = new sqlite3.Database(dbPath, (error) => {
    if (error) {
        console.error('Database connection failed:', error.message);
    } else {
        console.log('PeopleHub database connected successfully!');
    }
});

const schemaPath = path.join(__dirname, '../database/schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

db.exec(schema, (error) => {
    if (error) {
        console.error('Database table creation failed:', error.message);
    } else {
        console.log('Users and employees tables created successfully!');
    }
});

module.exports = db;
