# Zebra MC3300 Warehouse App

แอปพลิเคชันสำหรับการจัดการคลังสินค้า ออกแบบเฉพาะสำหรับเครื่อง Zebra MC3300 handheld computer

## 🚀 คุณสมบัติหลัก

### 🔐 Authentication
- ระบบ Login ที่เชื่อมต่อกับ API
- JWT Token authentication
- Auto-logout และ session management

### 📱 User Interface
- ออกแบบเฉพาะสำหรับ handheld device
- Touch-friendly interface
- Responsive design สำหรับหน้าจอ MC3300

### 🔍 Barcode Scanner
- Camera-based barcode scanning
- Manual barcode entry
- Scan history และ results
- Product information display

### 📊 Dashboard
- Real-time statistics
- Task management
- Inventory overview
- Recent activity tracking

### ⚙️ Settings
- Display และ sound configuration
- Network settings
- Notification preferences
- Device management

## 🛠 การติดตั้ง

### Prerequisites
- Node.js 16+ 
- npm หรือ yarn
- React development environment

### Installation Steps

```bash
# Clone repository
git clone <repository-url>
cd zebra-mc3300-warehouse-app

# Install dependencies
npm install

# Start development server
npm start
```

## 📁 โครงสร้างโปรเจค

```
src/
├── components/
│   ├── Login.js              # หน้า Login
│   ├── MainLayout.js         # Dashboard หลัก
│   ├── Profile.js            # หน้าโปรไฟล์ผู้ใช้
│   ├── Scan.js              # Barcode Scanner
│   ├── Settings.js          # การตั้งค่า
│   ├── StatusBar.js         # Status bar component
│   └── BottomNavigation.js  # Navigation menu
├── App.js                   # Main App component
├── index.js                 # Entry point
└── index.css               # Global styles
```

## 🔧 API Integration

### Authentication Endpoint
```javascript
POST http://172.28.72.15:1111/token
Content-Type: application/x-www-form-urlencoded

grant_type=password
username=rungsun
password=1234
scope=
client_id=string
client_secret=********
```

### การใช้งาน API ในโค้ด

```javascript
// Login.js
const response = await fetch('http://172.28.72.15:1111/token', {
  method: 'POST',
  headers: {
    'accept': 'application/json',
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body: new URLSearchParams({
    grant_type: 'password',
    username: username,
    password: password,
    scope: '',
    client_id: 'string',
    client_secret: '********'
  })
});
```

## 🎨 Design System

### สี (Colors)
- Primary: Blue-600 (#2563EB)
- Success: Green-600 (#16A34A)
- Warning: Yellow-600 (#CA8A04)
- Error: Red-600 (#DC2626)
- Gray: Gray-100 to Gray-900

### Typography
- Headings: Font-bold
- Body: Font-medium
- Captions: Font-normal, text-sm

### Components
- Buttons: Rounded-xl, shadow-sm
- Cards: Rounded-xl, border, shadow-sm
- Inputs: Rounded-lg, border focus:ring-2

## 📱 การใช้งานบนเครื่อง MC3300

### ข้อกำหนดเทคนิค
- Android 7.0+
- 4GB RAM
- Wi-Fi connectivity
- Camera สำหรับสแกนบาร์โค้ด

### การติดตั้งบนเครื่อง
1. Build โปรเจคสำหรับ production
2. Deploy ไปยัง web server
3. เข้าใช้ผ่าน browser บนเครื่อง MC3300
4. เพิ่ม shortcut ไปยัง home screen

### Performance Optimization
- ใช้ React.memo สำหรับ components
- Code splitting สำหรับ routes
- Image optimization
- Lazy loading สำหรับข้อมูลขนาดใหญ่

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Build for production
npm run build
```

## 🔒 Security

- HTTPS only in production
- JWT token expiration handling
- Input validation และ sanitization
- CORS configuration
- Environment variables สำหรับ sensitive data

## 📚 การใช้งาน

### Login
1. เปิดแอพและใส่ username/password
2. กดปุ่ม "Sign In"
3. ระบบจะ authenticate กับ API

### การสแกนบาร์โค้ด
1. ไปที่หน้า Scan
2. กดปุ่ม "Start Scanning"
3. ส่องกล้องไปที่บาร์โค้ด
4. ดูผลลัพธ์และข้อมูลสินค้า

### การจัดการข้อมูล
1. ดูสถิติใน Dashboard
2. อัพเดท inventory
3. ตรวจสอบ task ที่ได้รับมอบหมาย

## 🚀 Production Deployment

```bash
# Build for production
npm run build

# Deploy to server
# Copy build/ folder to web server
```

## 🤝 Contributing

1. Fork repository
2. สร้าง feature branch
3. Commit changes
4. Push to branch
5. สร้าง Pull Request

## 📄 License

MIT License - ดูไฟล์ LICENSE สำหรับรายละเอียด

## 📞 Support

สำหรับการสนับสนุนหรือคำถาม:
- Email: support@company.com
- Documentation: [Wiki Link]
- Issues: GitHub Issues