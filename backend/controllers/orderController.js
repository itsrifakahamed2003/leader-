import orderModel from "../models/orderModel.js";

//Global variables
const currency = 'Rs'
const deliveryCharge = 10


// Placing orders using COD method
const placeOrder = async (req,res) => {

    try {
        const {userId,items,amount,address} = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod:"COD",
            payment:false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        res.json ({success:true,message:"Order Placed"})

    } catch (error) {
        console.log(error)
        res.json ({success:false,message:"error.message"})
    }
}


// Placing orders using Stripe method
// const placeOrderStripe = async (req,res) => {

// }


// // Placing orders using Razorpay method
// const placeOrderRazorpay = async (req,res) => {

// }


// All orders data for Admin panel
const allOrders = async (req,res) => {
    
    try {
        
        const orders = await orderModel.find({})
        res.json({success:true,orders})
        
    } catch (error) {
        
         console.log(error)
        res.json ({success:false,message:"error.message"})
        
    }

}


// User order data for Frontend
const userOrders = async (req,res) => {
    try {
        const { userId } = req.body
        const orders = await orderModel.find({ userId })
        res.json({success:true, orders})
    } catch (error) {
        console.log(error)
        res.json ({success:false,message:"error.message"})
    }
}

// update order status from admin panel
const updateStatus = async (req,res) => {

    try {

        const {orderId, status} = req.body

        await orderModel.findByIdAndUpdate(orderId, {status})
        res.json({success:true, message:'Status Update'})
        
    } catch (error) {
        console.log(error)
        res.json({success:false,massage:error.massage})
    }

}

export{placeOrder,allOrders,userOrders,updateStatus}



