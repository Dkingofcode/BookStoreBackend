# BookStore API - Production Ready Backend

A comprehensive, production-grade REST API for managing an online bookstore built with Node.js, Express, and MongoDB.

## 🚀 Features

- ✅ **Authentication & Authorization**: JWT-based auth with refresh tokens
- ✅ **User Management**: Registration, login, profile management
- ✅ **Book Management**: CRUD operations with search, filter, and pagination
- ✅ **Order Processing**: Complete order lifecycle with payment integration
- ✅ **Payment Integration**: Stripe payment processing
- ✅ **Email Notifications**: Automated emails for verification and password reset
- ✅ **Caching**: Redis caching for improved performance
- ✅ **Security**: Helmet, rate limiting, input validation
- ✅ **Logging**: Winston for comprehensive logging
- ✅ **API Documentation**: Swagger/OpenAPI documentation
- ✅ **Docker Support**: Full containerization with Docker Compose
- ✅ **Production Ready**: Error handling, monitoring, health checks

## 📋 Prerequisites

- Node.js >= 18.0.0
- MongoDB >= 6.0
- Redis >= 7.0 (optional but recommended)
- npm >= 9.0.0

## 🛠️ Installation

### Local Development

1. Clone the repository
```bash
git clone https://github.com/yourusername/bookstore-api.git
cd bookstore-api
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
```bash
cp .env.example .env
# Edit .env with your configurations
```

4. Start MongoDB and Redis (if not using Docker)
```bash
# MongoDB
mongod

# Redis
redis-server
```

5. Run the application
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

### Docker Deployment

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 📚 API Documentation

Once the server is running, access the interactive API documentation at:
```
http://localhost:5000/api-docs
```

## 🔐 Environment Variables

See `.env.example` for all required environment variables.

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Watch mode
npm test:watch
```

## 📦 Production Deployment

### Heroku

```bash
heroku create your-app-name
heroku addons:create mongolab:sandbox
heroku addons:create heroku-redis:hobby-dev
git push heroku main
```

### AWS EC2

1. Launch an EC2 instance
2. Install Node.js, MongoDB, and Redis
3. Clone the repository
4. Set up environment variables
5. Use PM2 for process management
```bash
npm install -g pm2
pm2 start server.js --name bookstore-api
pm2 startup
pm2 save
```

### DigitalOcean

Similar to AWS EC2 deployment or use their App Platform for easier deployment.

## 📊 Monitoring

- Health check endpoint: `GET /health`
- Logs are stored in `logs/` directory
- Use PM2 for process monitoring in production

## 🔒 Security

- Passwords hashed with bcrypt
- JWT token-based authentication
- Rate limiting on sensitive endpoints
- Helmet.js for security headers
- Input validation and sanitization
- CORS configuration
- MongoDB injection prevention

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Your Name - [@yourhandle](https://twitter.com/yourhandle)

## 🙏 Acknowledgments

- Express.js team
- MongoDB team
- All open-source contributors
```

## 🎯 Quick Start Commands

```bash
# Install all dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev

# Start with Docker
docker-compose up -d

# Run tests
npm test

# Deploy to production
npm start
```

## ✅ Production Checklist

Before deploying to production:

- [ ] Set strong JWT secrets
- [ ] Configure MongoDB Atlas or production database
- [ ] Set up Redis for caching
- [ ] Configure email service (SendGrid/Gmail)
- [ ] Set up Stripe payment keys
- [ ] Configure CORS for your domain
- [ ] Set up SSL/TLS certificates
- [ ] Configure environment variables
- [ ] Set up logging and monitoring
- [ ] Test all endpoints
- [ ] Set up backup strategy
- [ ] Configure rate limiting
- [ ] Review security headers
