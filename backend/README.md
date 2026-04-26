# Byte Engineers Backend API

PHP REST API for the Byte Engineers admin panel with MySQL database.

## Setup Instructions

### 1. Database Setup
1. Log into your Namecheap cPanel
2. Go to **MySQL Databases**
3. Create a new database
4. Create a database user and set a strong password
5. Add the user to the database with ALL PRIVILEGES
6. Go to **phpMyAdmin**
7. Select your database
8. Import `database/schema.sql` or run the SQL commands

### 2. Configuration
1. Edit `config/config.php`
2. Update database credentials:
   - `DB_HOST` (usually 'localhost')
   - `DB_NAME` (your database name)
   - `DB_USER` (your database user)
   - `DB_PASS` (your database password)
3. Change `JWT_SECRET` to a random string
4. Set `DEBUG_MODE` to `false` for production

### 3. Upload to Server
1. Upload the entire `backend` folder to your server
2. Recommended location: `public_html/api/`
3. Ensure the `uploads` folder has write permissions (755)

### 4. Test API
Test endpoints:
- `GET /api/projects` - Should return all projects
- `POST /api/auth/login` - Login with username: admin, password: admin123

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/verify` - Verify token

### Projects (Public GET, Protected POST/PUT/DELETE)
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get single project
- `POST /api/projects` - Create project (requires auth)
- `PUT /api/projects/{id}` - Update project (requires auth)
- `DELETE /api/projects/{id}` - Delete project (requires auth)

### Messages
- `GET /api/messages` - Get all messages (requires auth)
- `POST /api/messages` - Create message (public - contact form)
- `PUT /api/messages/{id}/read` - Mark as read (requires auth)
- `DELETE /api/messages/{id}` - Delete message (requires auth)

### Stats
- `GET /api/stats` - Get dashboard statistics (requires auth)

## Default Admin Credentials
- Username: `admin`
- Password: `admin123`

**IMPORTANT:** Change the admin password after first login!

## Security Notes
- All passwords are hashed with bcrypt
- JWT tokens expire after 7 days
- Protected routes require Bearer token in Authorization header
- CORS is configured for your frontend domain

## Troubleshooting

### 500 Internal Server Error
- Check database credentials in `config/config.php`
- Ensure database exists and schema is imported
- Check PHP error logs in cPanel

### CORS Errors
- Update `ALLOWED_ORIGIN` in `config/config.php`
- Ensure `.htaccess` is configured correctly

### Authentication Issues
- Verify JWT_SECRET is set
- Check token format: `Bearer {token}`
- Ensure token hasn't expired
