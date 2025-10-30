# Deployment Guide - WFM Roster Generator AI

## 📋 Table of Contents
1. [Local Development](#local-development)
2. [Production Deployment](#production-deployment)
3. [Docker Deployment](#docker-deployment)
4. [Cloud Deployment](#cloud-deployment)
5. [Troubleshooting](#troubleshooting)

---

## Local Development

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn

### Setup Steps

1. **Clone/Extract the project:**
   ```bash
   cd wfm-roster-app
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate.bat  # Windows
   # source venv/bin/activate  # macOS/Linux
   pip install -r requirements.txt
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start Development Servers:**

   Terminal 1 (Backend):
   ```bash
   cd backend
   venv\Scripts\activate.bat
   python main.py
   ```

   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm start
   ```

5. **Access Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

---

## Production Deployment

### Backend Production Setup

1. **Install Production Dependencies:**
   ```bash
   pip install gunicorn
   ```

2. **Create Production Config:**
   ```bash
   # backend/.env
   API_HOST=0.0.0.0
   API_PORT=8000
   API_RELOAD=false
   ```

3. **Run with Gunicorn:**
   ```bash
   gunicorn -w 4 -b 0.0.0.0:8000 main:app
   ```

### Frontend Production Build

1. **Build React App:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Serve with Static Server:**
   ```bash
   npm install -g serve
   serve -s build -l 3000
   ```

### Environment Variables

Create `.env` files for production:

**Backend (.env):**
```
API_HOST=0.0.0.0
API_PORT=8000
API_RELOAD=false
UPLOAD_FOLDER=/var/uploads
MAX_FILE_SIZE=10485760
```

**Frontend (.env.production):**
```
REACT_APP_API_URL=https://your-api-domain.com/api
```

---

## Docker Deployment

### Dockerfile for Backend

Create `backend/Dockerfile`:
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8000", "main:app"]
```

### Dockerfile for Frontend

Create `frontend/Dockerfile`:
```dockerfile
FROM node:16-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM node:16-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=build /app/build ./build

CMD ["serve", "-s", "build", "-l", "3000"]
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - API_HOST=0.0.0.0
      - API_PORT=8000
    volumes:
      - ./backend/uploads:/app/uploads

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - REACT_APP_API_URL=http://localhost:8000/api
    depends_on:
      - backend

volumes:
  uploads:
```

### Run with Docker Compose

```bash
docker-compose up -d
```

---

## Cloud Deployment

### AWS Deployment

#### Using Elastic Beanstalk

1. **Backend Deployment:**
   ```bash
   cd backend
   eb init -p python-3.9 wfm-roster-backend
   eb create wfm-roster-env
   eb deploy
   ```

2. **Frontend Deployment (S3 + CloudFront):**
   ```bash
   cd frontend
   npm run build
   aws s3 sync build/ s3://your-bucket-name
   ```

### Heroku Deployment

1. **Backend:**
   ```bash
   cd backend
   heroku create wfm-roster-api
   git push heroku main
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm run build
   heroku create wfm-roster-app
   git push heroku main
   ```

### Azure Deployment

1. **Create Resource Group:**
   ```bash
   az group create --name wfm-roster-rg --location eastus
   ```

2. **Deploy Backend:**
   ```bash
   az appservice plan create --name wfm-roster-plan --resource-group wfm-roster-rg --sku B1 --is-linux
   az webapp create --resource-group wfm-roster-rg --plan wfm-roster-plan --name wfm-roster-api --runtime "PYTHON|3.9"
   ```

3. **Deploy Frontend:**
   ```bash
   az staticwebapp create --name wfm-roster-app --resource-group wfm-roster-rg --source . --location eastus
   ```

---

## Performance Optimization

### Backend Optimization

1. **Enable Caching:**
   ```python
   from fastapi_cache2 import FastAPICache2
   from fastapi_cache2.backends.redis import RedisBackend
   ```

2. **Database Connection Pooling:**
   ```python
   from sqlalchemy.pool import QueuePool
   ```

3. **Async Processing:**
   ```python
   from celery import Celery
   ```

### Frontend Optimization

1. **Code Splitting:**
   ```javascript
   const RosterGenerator = React.lazy(() => import('./components/RosterGenerator'));
   ```

2. **Image Optimization:**
   - Use WebP format
   - Compress images
   - Lazy load images

3. **Bundle Analysis:**
   ```bash
   npm install --save-dev source-map-explorer
   npm run build
   npm run analyze
   ```

---

## Monitoring & Logging

### Backend Monitoring

1. **Add Logging:**
   ```python
   import logging
   logger = logging.getLogger(__name__)
   logger.info("Roster generated successfully")
   ```

2. **Health Check Endpoint:**
   ```python
   @app.get("/health")
   async def health_check():
       return {"status": "healthy"}
   ```

3. **Metrics Collection:**
   ```bash
   pip install prometheus-client
   ```

### Frontend Monitoring

1. **Error Tracking:**
   ```javascript
   import * as Sentry from "@sentry/react";
   Sentry.init({ dsn: "your-sentry-dsn" });
   ```

2. **Performance Monitoring:**
   ```javascript
   import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';
   ```

---

## Security Considerations

### Backend Security

1. **CORS Configuration:**
   ```python
   app.add_middleware(
       CORSMiddleware,
       allow_origins=["https://yourdomain.com"],
       allow_credentials=True,
       allow_methods=["GET", "POST"],
       allow_headers=["*"],
   )
   ```

2. **Rate Limiting:**
   ```bash
   pip install slowapi
   ```

3. **Input Validation:**
   ```python
   from pydantic import BaseModel, validator
   ```

### Frontend Security

1. **HTTPS Only:**
   - Use SSL/TLS certificates
   - Redirect HTTP to HTTPS

2. **Content Security Policy:**
   ```html
   <meta http-equiv="Content-Security-Policy" content="default-src 'self'">
   ```

3. **Secure Headers:**
   ```python
   from fastapi.middleware.trustedhost import TrustedHostMiddleware
   ```

---

## Database Setup (Optional)

If you want to persist data:

1. **Install PostgreSQL:**
   ```bash
   pip install psycopg2-binary sqlalchemy
   ```

2. **Create Database:**
   ```sql
   CREATE DATABASE wfm_roster;
   ```

3. **Update Connection String:**
   ```python
   DATABASE_URL = "postgresql://user:password@localhost/wfm_roster"
   ```

---

## Backup & Recovery

### Backup Strategy

1. **Daily Backups:**
   ```bash
   # Backup uploads folder
   tar -czf uploads_backup_$(date +%Y%m%d).tar.gz uploads/
   ```

2. **Database Backups:**
   ```bash
   pg_dump wfm_roster > backup_$(date +%Y%m%d).sql
   ```

### Recovery Procedure

1. **Restore Uploads:**
   ```bash
   tar -xzf uploads_backup_20240101.tar.gz
   ```

2. **Restore Database:**
   ```bash
   psql wfm_roster < backup_20240101.sql
   ```

---

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find process using port
lsof -i :8000
# Kill process
kill -9 <PID>
```

#### CORS Errors
- Verify backend CORS configuration
- Check frontend API URL
- Ensure both servers are running

#### File Upload Issues
- Check upload folder permissions
- Verify file size limits
- Validate file format

#### Memory Issues
- Reduce worker count
- Enable pagination
- Implement caching

### Debug Mode

Enable debug logging:
```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

---

## Maintenance

### Regular Tasks

1. **Weekly:**
   - Check error logs
   - Monitor disk space
   - Verify backups

2. **Monthly:**
   - Update dependencies
   - Review performance metrics
   - Clean old uploads

3. **Quarterly:**
   - Security audit
   - Performance optimization
   - Capacity planning

---

## Support & Documentation

- **API Documentation**: http://localhost:8000/docs
- **README**: See README.md
- **Quick Start**: See QUICKSTART.md

---

**Last Updated**: November 2024
**Version**: 1.0.0
