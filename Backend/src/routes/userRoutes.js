const express = require("express");
const userController = require("../controllers/usercontroller");
const {isAuth} = require("../middleware/isAuth");
const upload = require("../middleware/multer");

const router = express.Router();

// console.log("Hi");
router.get("/current", isAuth, userController.currentUser );
router.put("/update", isAuth, upload.single("assistantImage") , userController.updateAssistant );
router.post("/asktoassistant", isAuth, userController.askToAssistant);

module.exports = router;