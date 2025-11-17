const multer  = require('multer')
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null,  path.join(__dirname, '../public/uploads'))
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname)
    // console.log(req);
    console.log("file", file);
  }
})

const upload = multer({ storage })
module.exports = upload;