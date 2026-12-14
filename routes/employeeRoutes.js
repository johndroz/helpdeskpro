const express = require("express");
const bcrypt = require('bcrypt');
const path = require('path');
const userModel = require('../models/userModel');
const ticketModel = require('../models/ticketModel');
const commentModel = require('../models/commentModel');
const {requireRole} = require("../middleware/requireRole");
const router = express.Router();

router.get("/", requireRole("Employee"), (req, res)=>{
    res.sendFile(path.join(__dirname, '../pages/employees/employee.html'));
});

router.get("/tickets", requireRole("Employee"), (req, res)=>{
    res.sendFile(path.join(__dirname, "../pages/employees/employee-tickets.html"));
});

router.post("/tickets/create", requireRole("Employee"), async (req, res)=>{
    //get the form data and call the ticketModel to create the ticket.
    const { title, category_id, priority, description } = req.body;

    try {
        const ticket = await ticketModel.createTicket({title: title, description: description, priority: priority, userId: req.session.user.userId, categoryId: category_id});
        await commentModel.createComment({
            ticketId: ticket.id,
            userId: 7,
            commentText: "TICKET CREATED"
          });
        return res.redirect(`details?id=${ticket.id}`)
    } catch (err){
        console.log(err);
        return res.json({
            success: false,
            message: "The ticket was not created"
        });
    }
});

router.get("/tickets/details", requireRole("Employee"), async (req, res)=>{
    res.sendFile(path.join(__dirname, "../pages/employees/employee-ticket-details.html"));
});

router.post("/tickets/:ticketId/comments", requireRole("Employee"), async (req, res) => {
    const ticketId = Number.parseInt(req.params.ticketId, 10);
    const userId = req.session.user?.userId;
    const commentText = req.body.comment_text?.trim();

    try{
  
        if (!userId) {
        return res.redirect("/?error=login");
        }
    
        if (!Number.isInteger(ticketId) || !commentText) {
        return res.status(400).send("Invalid comment submission.");
        }
    
        const ticket = ticketModel.findTicketById(ticketId);
    
        // Treat unauthorized tickets as not found so their existence is not revealed.
        if (!ticket || ticket.user_id !== userId) {
        return res.status(404).send("Ticket not found.");
        }
    
        if (ticket.status !== "Open" && ticket.status !== "In Progress") {
        return res.status(409).send(
            "Comments can only be added to open or in-progress tickets."
        );
        }
  
        await commentModel.createComment({
            ticketId,
            userId,
            commentText
          });

          return res.redirect(
            `/employees/tickets/details?id=${ticketId}&feedback=comment-added`
          );
    } catch(err){
        console.error("Unable to create comment:", err);
        return res.status(500).send("Unable to add the comment.");
    }
  });

router.get("/api/ticket", requireRole("Employee"), async (req, res) =>{
    const user = req.session.user;
    const ticketId = req.query.id;

    try{
        const ticket = await ticketModel.findTicketById(ticketId);
        if(!ticket) return res.json({success: false, message: "Ticket was not found."})
        if (ticket.user_id == user.userId){
            return res.json({
                success: true, ticket, user
            });
        } else {
            return res.json({success: false, message: "Something was wrong."});
        }
    } catch(err){
        console.log(err)
        return res.json({success: false});
    }
});

router.get("/api/ticket/comments", requireRole("Employee"), async (req, res) =>{
    const user = req.session.user;
    const ticketId = req.query.id;

    try{
        const comments = await commentModel.findCommentsByTicketId(ticketId);
        if(!comments) return res.json({success: false, message: "No comments with ticket ID."});
        return res.json({success: true, comments, user});
    } catch(err){
        console.log(err);
        return res.json({success: false, message: "Unable to get comments."});
    }
});

router.get("/api/tickets", requireRole("Employee"), async (req, res) =>{
    const user = req.session.user;
    try{
        const tickets = await ticketModel.findTicketsByUserId(user.userId);
        if (tickets){
            return res.json({
                success: true, tickets, user
            });
        } else {
            return res.json({success: false, message: "Something was wrong."});
        }
    } catch(err){
        console.log(err);
        return res.json({success: false});
    }
});

router.get("/api/user", requireRole("Employee"), async (req, res) =>{
    const user = req.session.user;
    try{
        if (user) return res.json({success: true, user}) 
        else return res.json({success: false, message: "Something was wrong."});
    } catch(err){
        console.log(err);
        return res.json({success: false});
    }
});




module.exports = router;