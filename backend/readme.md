# Food Image Analyzer Backend

This is the Node.js backend service for the Food Image Analyzer application. It handles image uploads, storage, and communication with the ML model service.

## Architecture

The backend consists of two separate services:
1. **Node.js Server** (This repository) - Handles image uploads and storage
2. **FastAPI Server** - Handles ML model predictions (in separate repository)

## Features

- 🖼️ Image upload handling with Multer
- 📁 File storage management
- 🔄 CORS configuration for secure frontend communication
- 📝 MongoDB integration for image metadata storage
- ⚡ Express.js powered REST API
- 🔌 Integration with FastAPI ML service

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Multer (for file uploads)
- CORS
- Mongoose
- dotenv (for environment variables)

## API Endpoints

### Image Routes
- `POST /image/upload` - Upload a new image
- `GET /image/:id` - Get image by ID
- `GET /image/file/:filename` - Get image file by filename

## Project Structure

```
backend/
│
├── config/
│   ├── db.js         # Database configuration
│   └── env.js        # Environment variables setup
│
├── controllers/
│   └── imageController.js    # Image handling logic
│
├── middleware/
│   ├── errorMiddleware.js    # Error handling
│   └── multerMiddleware.js   # File upload configuration
│
├── models/
│   └── imageModel.js         # MongoDB image schema
│
├── routes/
│   ├── imageRoute.js         # Image routes
│   
│
├── uploads/
│   └── images/              # Stored images
│
├── .env                     # Environment variables
├── .env.example            # Environment template
├── app.js                  # Main application file
└── package.json            # Dependencies and scripts
```

## Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
FRONTEND_URL=http://localhost:3000
ML_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
```

## Environment Variables

- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `FRONTEND_URL`: Frontend application URL
- `ML_API_URL`: FastAPI ML service URL

## API Documentation

### Upload Image
```http
POST /image/upload
Content-Type: multipart/form-data

Request Body:
- image: File
```

### Get Image
```http
GET /image/:id

Response:
{
  "_id": "string",
  "filename": "string",
  "path": "string",
  "createdAt": "date"
}
```

## Error Handling

The application includes centralized error handling through the `errorMiddleware`. Common errors:

- 400: Bad Request
- 404: Not Found
- 500: Internal Server Error

## Security

- CORS configuration for secure frontend communication
- File type validation
- Size limits on uploads
- Secure file naming

## Development

```bash
# Run in development mode
npm run dev

# Run in production mode
npm start
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## Author

Khalid Hussain - [GitHub Profile](https://github.com/mkhalidh)

## License

This project is licensed under the MIT License - see the LICENSE file for details.