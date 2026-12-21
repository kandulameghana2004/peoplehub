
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
        return;
    }

    db.all('PRAGMA table_info(users)', (error, columns) => {
        if (error) {
            console.error(error.message);
            return;
        }

        const hasRole = columns.some(column => column.name === 'role');

        const finishMigration = () => {
            db.run(
                "UPDATE users SET role = 'admin' WHERE email = ?",
                ['admin@peoplehub.com'],
                (error) => {
                    if (error) {
                        console.error('Admin role update failed:', error.message);
                    } else {
                        console.log('User roles configured successfully!');
                    }
                }
            );
        };

        if (!hasRole) {
            db.run(
                `ALTER TABLE users ADD COLUMN role TEXT NOT NULL
                 DEFAULT 'candidate'
                 CHECK (role IN ('admin', 'candidate'))`,
                (error) => {
                    if (error) {
                        console.error('Role migration failed:', error.message);
                        return;
                    }

                    console.log('Role column added successfully!');
                    finishMigration();
                }
            );
        } else {
            finishMigration();
        }
    });
});

module.exports = db;
