# NVIDIA AI Integration with BrowserPilot

## 🚀 Quick Start Guide

### 1. Get NVIDIA API Key
1. Visit [NVIDIA API Portal](https://www.nvidia.com/en-us/ai-foundry/)
2. Sign up for API access
3. Get your API key

### 2. Configure Environment
```bash
# Copy the example environment file
cp .env.example .env

# Edit the .env file with your NVIDIA API key
# NVIDIA_API_KEY=your_actual_nvidia_api_key_here
```

### 3. Install Dependencies
```bash
# Activate virtual environment (if not already active)
venv\Scripts\activate

# Install required packages
pip install -r requirements.txt
```

### 4. Test Integration
```bash
# Test NVIDIA API connectivity
python test_nvidia_integration.py
```

### 5. Start BrowserPilot
```bash
# Start backend
python -m uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000

# In another terminal, start frontend
cd frontend
npm run dev
```

## 🤖 NVIDIA Models Used

BrowserPilot uses NVIDIA's powerful AI models:

- **Vision Model**: `nvidia/nemotron-4-340b-instruct`
- **Capabilities**: Web page analysis, element detection, navigation decisions
- **Features**: Anti-bot detection, CAPTCHA solving, content extraction

## 📋 Available Features

### ✅ Vision-Based Navigation
- Real-time web page analysis
- Intelligent element detection
- Context-aware navigation decisions

### ✅ Anti-Bot Detection
- Cloudflare challenge detection
- CAPTCHA identification and solving
- Proxy rotation recommendations

### ✅ Universal Data Extraction
- AI-powered content analysis
- Multiple output formats (JSON, CSV, PDF, etc.)
- Context-aware information extraction

## 🔧 Configuration Options

### Environment Variables
```bash
# Required
NVIDIA_API_KEY=your_nvidia_api_key_here

# Optional
SCRAPER_PROXIES=[{"server": "http://proxy1:port", "username": "user", "password": "pass"}]
```

### NVIDIA Model Settings
- **Temperature**: 0.1 (for consistent responses)
- **Max Tokens**: 1000-2000 (depending on task)
- **API Base**: `https://integrate.api.nvidia.com/v1`

## 🚨 Troubleshooting

### Common Issues

**API Key Not Found**
```
❌ NVIDIA_API_KEY not found in environment
```
**Solution**: Make sure your `.env` file contains `NVIDIA_API_KEY=your_key`

**API Connection Failed**
```
⚠️ API connectivity test failed
```
**Solution**: Check your NVIDIA API key and internet connection

**Model Not Available**
```
⚠️ No NVIDIA models found
```
**Solution**: Ensure your NVIDIA API account has access to the required models

### Debug Mode
For debugging, you can enable verbose logging:
```bash
export PYTHONPATH="${PYTHONPATH}:$(pwd)"
python -c "import os; print('NVIDIA_API_KEY:', os.getenv('NVIDIA_API_KEY', 'NOT_SET'))"
```

## 🎯 Usage Examples

### Basic Web Automation
```python
from backend.vision_model import decide

# Get AI decision for web navigation
result = await decide(screenshot_bytes, page_state, "Find contact information")
print(f"AI Action: {result['action']}")
```

### Data Extraction
```python
from backend.universal_extractor import UniversalExtractor

extractor = UniversalExtractor()
data = await extractor.extract_intelligent_content(browser, "Extract company information")
```

### Anti-Bot Detection
```python
from backend.anti_bot_detection import AntiBotVisionModel

detector = AntiBotVisionModel()
result = await detector.analyze_anti_bot_page(screenshot, prompt, url)
```

## 📞 Support

- **Documentation**: Check the README.md and inline code comments
- **Issues**: Report problems via GitHub Issues
- **Community**: Join discussions for help and tips

---

🎉 **Your BrowserPilot is now powered by NVIDIA AI!**
