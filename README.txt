CET138 PORTFOLIO - SETUP INSTRUCTIONS

1. Install Node.js and MySQL Server.
2. Open MySQL Workbench or phpMyAdmin and run database.sql.
3. Copy .env.example to a new file named .env.
4. Edit .env and enter your MySQL password.
5. Open a terminal in this project folder.
6. Run: npm install
7. Run: npm start
8. Open: http://localhost:3000
9. API test: http://localhost:3000/api
10. Contact messages can be checked with:
    SELECT * FROM cet138_portfolio.contacts;

IMPORTANT:
The /api/contacts route is for local development/testing only. Add
authentication and authorization before deploying it publicly.
Do not share your .env file or MySQL password.
