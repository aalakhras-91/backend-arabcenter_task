const express = require('express');
const crypto = require('crypto');
const cors = require('cors');

const app = express();
// ✅ تفعيل CORS للسماح بالاتصال من الواجهة الأمامية
app.use(cors());

app.use(express.json());

// إعداد مفتاح سري ثابت (للتجربة فقط)
const SECRET_KEY = crypto.randomBytes(32);

// دالة التشفير
function encryptText(text) {
  const iv = crypto.randomBytes(16); // متجه التهيئة
  const cipher = crypto.createCipheriv('aes-256-cbc', SECRET_KEY, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return {
    iv: iv.toString('hex'),
    encryptedText: encrypted
  };
}

// نقطة النهاية لتشفير النص
app.post('/api/encrypt', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'يرجى إدخال نص للتشفير' });

  const result = encryptText(text);
  res.json(result);
});

const PORT = process.env.PORT || 4000 ;
app.listen(PORT, () => {
  console.log(`✅ API يعمل على http://localhost:${PORT}`);
});

const styles = {
  container: {
    maxWidth: '600px',
    margin: '3rem auto',
    padding: '2rem',
    borderRadius: '12px',
    background: '#f9fafb',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    textAlign: 'center',
    fontFamily: 'Segoe UI, sans-serif',
    direction: 'rtl',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '2rem',
    color: '#1e3a8a',
  },
  weatherButton: {
    display: 'inline-block',
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    borderRadius: '8px',
    textDecoration: 'none',
    transition: 'background-color 0.3s ease',
  },
};