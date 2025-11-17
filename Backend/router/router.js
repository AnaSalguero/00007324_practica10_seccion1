import express from 'express';
import {verifyToken} from '../utils/middleware/index.js';
import { displayHome } from "../controllers/displayHome.js";
import { SingIn } from "../controllers/signin.js";
import { SingUp } from "../controllers/signup.js";
import { getUserById, getUsers} from "../controllers/getUsers.js";
import { updateUser } from "../controllers/updateUser.js";
import { deleteUser } from "../controllers/deleteUser.js";
import {getCustomers,getCustomerByCode} from "../controllers/Customers.js";
import {registerSale,getSale,salesReport} from "../controllers/Sales.js";

const router = express.Router();

router.get("/", displayHome);
router.post("/signin", SingIn);
router.post("/signup", SingUp);
router.get("/users", verifyToken, getUsers);
router.get("/users/:id", verifyToken, getUserById);
router.put("/users/:id", verifyToken, updateUser);
router.delete('/users/:id', verifyToken, deleteUser);

//Laboratorio 10
router.get("/customers", getCustomers);
router.post("/sales", registerSale);
router.get("/sales", getSale);
router.get("/customers/search",getCustomerByCode);
router.get("/sales/report", salesReport);

export default router;