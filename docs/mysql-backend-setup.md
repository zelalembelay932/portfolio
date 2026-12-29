# MySQL Backend Setup

Create a Hostinger MySQL database and application database user. Grant only the privileges required for migration and application operations.

Use `DATABASE_URL` when Hostinger provides it. Otherwise configure:

```text
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=your_database
DB_USER=your_database_user
DB_PASSWORD=your_database_password
```

Use `127.0.0.1`, not `localhost`, for a local Hostinger application connection.

Run:

```powershell
cd backend
npm install
npm run migrate
```

The migration system applies `database/migrations/*.sql` once and never drops tables or databases.
