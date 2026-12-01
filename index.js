const express = require('express');
const multer = require('multer');
const path = require('path');
const ejs = require('ejs');
const app = express();
const port = 3000;
const service = require('./service');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
   return cb(null,'./upload');
  },
  filename: function (req, file, cb) {
    return cb(null, `${Date.now()}-${file.originalname}`);
  }
})
const upload = multer({ storage: storage });

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));
app.use(express.urlencoded({ extended: false }));
console.log("ho ja");
app.patch('/',(req,res){
  console.log('kl');
})
app.get('/', (req, res) => {
  res.render('homepage');
});
app.post('/uploads', upload.single('profileImage'), (req, res) => {
  console.log(req.body);
  console.log(req.file);
  return res.redirect('/');
});
app.delete('/delete/:id', (req, res) => {
  try {
    const fileId = Number(req.params.id);

    const fileIndex = uploadedFiles.findIndex(
      (file) => file.id === fileId
    );

    if (fileIndex === -1) {
      return res.status(404).send({
        success: false,
        message: 'File not found',
      });
    }
// Global error handling
app.use((err, req, res, next) => {
  return res.status(400).send({
    error: err.message,
  });
});
app.get('/data', service.getData);
{
  console.log("hello"
}
 getData();
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
