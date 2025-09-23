# Food Image Analyzer & Uploader

A modern web application that combines image uploading capabilities with AI-powered food recognition. Built with Next.js for the frontend and powered by dual backends: Node.js for image handling and FastAPI for ML model predictions.

## Features

- 📤 Upload food images in multiple formats (JPEG, JPG, PNG, SVG, GIF)
- 🔍 Get instant AI-powered food recognition
- 📊 View confidence scores for predictions
- 🔗 Share analyzed images via custom URLs
- 🍔 Recognizes 102 different food items
- 💻 Modern, responsive UI

## Tech Stack

- **Frontend**: Next.js with React
- **Backend**: 
  - Node.js server for image uploads and storage
  - FastAPI server for ML model predictions
- **ML Model**: Custom-trained food recognition model

## Getting Started

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Configure environment variables:
Create a `.env.local` file with:
```env
NEXT_PUBLIC_UPLOAD_API=http://localhost:5000
NEXT_PUBLIC_ML_API=http://localhost:8000
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Endpoints

The application uses two backend servers:

### Node.js Backend (Image Upload)
- `POST /image/upload` - Upload and store images
- `GET /image/:id` - Retrieve uploaded images

### FastAPI Backend (ML Model)
- `POST /predict` - Get food predictions for uploaded images

## Requirements

- Node.js 14.0 or later
- Python 3.8 or later (for ML backend)
- Modern web browser
- Backend servers running on ports 5000 (Node.js) and 8000 (FastAPI)

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Node.js Documentation](https://nodejs.org/docs)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own learning and development.

## Created By

Khalid Hussain - [GitHub Profile](https://github.com/mkhalidh)