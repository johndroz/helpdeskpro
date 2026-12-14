const express = require("express");
const bcrypt = require('bcrypt');
const path = require('path');
const userModel = require('../models/userModel');
const ticketModel = require('../models/ticketModel');
const commentModel = require('../models/commentModel');
const reportModel = require("../models/reportModel");
const {requireRole} = require("../middleware/requireRole");
const router = express.Router();

function isValidDate(dateValue) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
      return false;
    }
  
    const [year, month, day] = dateValue
      .split("-")
      .map(Number);
  
    const date = new Date(
      Date.UTC(year, month - 1, day)
    );
  
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }

router.get("/", requireRole("IT_Staff"), (req, res)=>{
    res.sendFile(path.join(__dirname, '../pages/staff/staff.html'));
});

router.get("/search", requireRole("IT_Staff"), (req, res)=>{
    res.sendFile(path.join(__dirname, '../pages/staff/staff-tickets.html'));
});

router.get("/tickets", requireRole("IT_Staff"), (req, res)=>{
    res.sendFile(path.join(__dirname, "../pages/staff/staff-tickets.html"));
});

router.get("/tickets/details", requireRole("IT_Staff"), async (req, res)=>{
    res.sendFile(path.join(__dirname, "../pages/staff/staff-ticket-details.html"));
});
router.get("/reports", requireRole("IT_Staff"), async (req, res)=>{
    res.sendFile(path.join(__dirname, "../pages/staff/staff-reports.html"));
});

router.post("/tickets/:ticketId/comments", requireRole("IT_Staff"), async (req, res) => {
    const ticketId = Number.parseInt(req.params.ticketId, 10);
    const userId = req.session.user?.userId;
    const commentText = req.body.comment_text?.trim();
    const isInternal = Number.parseInt(req.body.isInternal, 10);

    try{
  
        if (!userId) {
        return res.redirect("/?error=login");
        }
    
        if (!Number.isInteger(ticketId) || !commentText) {
        return res.status(400).send("Invalid comment submission.");
        }
    
        const ticket = ticketModel.findTicketById(ticketId);
    
        // Treat unauthorized tickets as not found so their existence is not revealed.
        if (!ticket) {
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
            commentText,
            isInternal
          });

          return res.redirect(
            `/staff/tickets/details?id=${ticketId}&feedback=comment-added`
          );
    } catch(err){
        console.error("Unable to create comment:", err);
        return res.status(500).send("Unable to add the comment.");
    }
  });

  router.post("/tickets/:ticketId/status", requireRole("IT_Staff"), async (req, res) => {
    const ticketId = Number.parseInt(req.params.ticketId, 10);
    const userId = req.session.user?.userId;
    const status = req.body.status;

    try{
  
        if (!userId) {
        return res.redirect("/?error=login");
        }
    
        if (!Number.isInteger(ticketId)) {
        return res.status(400).send("Invalid operation.");
        }
    
        const ticket = ticketModel.findTicketById(ticketId);
    
        // Treat unauthorized tickets as not found so their existence is not revealed.
        if (!ticket) {
        return res.status(404).send("Ticket not found.");
        }

        if(status != ticket.status && (["Open", "In Progress", "Resolved", "Closed"].includes(status))){
            await ticketModel.updateStatus({ticketId: ticket.id, status: status});
            await commentModel.createComment({
                ticketId,
                userId: 7,
                commentText: `TICKET STATUS UPDATE: ${status}`,
                isInternal: 0
            });
            return res.redirect(`/staff/tickets/details?id=${ticketId}&feedback=status-updated`);
        } else {
            return res.status(400).send("Invalid status.");
        }

    } catch(err){
        console.error("Unable to create comment:", err);
        return res.status(500).send("Unable to add the comment.");
    }
  });

  router.post("/tickets/:ticketId/assigned", requireRole("IT_Staff"), async (req, res) => {
    const ticketId = Number.parseInt(req.params.ticketId, 10);
    const userId = req.session.user?.userId;
    const assignment = req.body.assignment;

    try{
  
        if (!userId) {
        return res.redirect("/?error=login");
        }
    
        if (!Number.isInteger(ticketId)) {
        return res.status(400).send("Invalid operation.");
        }
    
        const ticket = ticketModel.findTicketById(ticketId);
    
        // Treat unauthorized tickets as not found so their existence is not revealed.
        if (!ticket) {
        return res.status(404).send("Ticket not found.");
        }

        if(assignment == "Unassign Ticket" && ticket.assigned_to != undefined){
            await ticketModel.updateAssigned({ticketId: ticket.id, assigned_to: undefined});
            await commentModel.createComment({
                ticketId,
                userId: 7,
                commentText: `TECHNICIAN ASSIGNMENT: Unassigned`,
                isInternal: 0
            });
            return res.redirect(`/staff/tickets/details?id=${ticketId}&feedback=assigned-updated`);
        }
        else if(assignment != ticket.assigned_to && (["Open", "In Progress"].includes(ticket.status))){
            await ticketModel.updateAssigned({ticketId: ticket.id, assigned_to: assignment});
            let tech = userModel.findUserById(assignment);
            await commentModel.createComment({
                ticketId,
                userId: 7,
                commentText: `TECHNICIAN ASSIGNMENT: ${tech.email}`,
                isInternal: 0
            });
            return res.redirect(`/staff/tickets/details?id=${ticketId}&feedback=assigned-updated`);
        } else {
            return res.status(400).send("Invalid assignment.");
        }

    } catch(err){
        console.error("Unable to create comment:", err);
        return res.status(500).send("Unable to update assignment.");
    }
  });

router.get("/api/ticket", requireRole("IT_Staff"), async (req, res) =>{
    const user = req.session.user;
    ticketId = req.query.id;

    try{
        const ticket = await ticketModel.findTicketById(ticketId);
        if (ticket){
            return res.json({
                success: true, ticket, user
            });
        } else {
            return res.json({success: false, message: "Something was wrong when getting the ticket."});
        }
    } catch(err){
        console.log(err)
        return res.json({success: false});
    }
});

router.get("/api/ticket/comments", requireRole("IT_Staff"), async (req, res) =>{
    const user = req.session.user;
    const ticketId = req.query.id;

    try{
        const comments = await commentModel.findCommentsByTicketId(ticketId, true);
        if(!comments) return res.json({success: false, message: "No comments with ticket ID."});
        return res.json({success: true, comments, user});
    } catch(err){
        console.log(err);
        return res.json({success: false, message: "Unable to get comments."});
    }
});

router.get("/api/tickets", requireRole("IT_Staff"), async (req, res) =>{
    const user = req.session.user;
    try{
        const tickets = await ticketModel.findTickets();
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

router.get("/api/users", requireRole("IT_Staff"), async (req, res) =>{
    const user = req.session.user;
    try{
        const users = await userModel.findUsersByRole('IT_Staff');
        if (users){
            return res.json({
                success: true, users, user
            });
        } else {
            return res.json({success: false, message: "Could not get staff."});
        }
    } catch(err){
        console.log(err);
        return res.json({success: false, message: "Error getting IT Staff users."});
    }
});

router.get("/api/reports", requireRole("IT_Staff"), (req, res) => {
      const { startDate, endDate } = req.query;
      const user = req.session.user;
  
      if (!isValidDate(startDate) || !isValidDate(endDate)) {
        return res.status(400).json({
          success: false,
          message: "A valid start and end date are required."
        });
      }
  
      // YYYY-MM-DD values can be compared directly.
      if (startDate > endDate) {
        return res.status(400).json({ success: false, message: "The start date cannot be after the end date"});
      }
  
      try {
        const report = reportModel.generateReport(startDate, endDate);
        return res.json({success: true, report, user});
      } catch (err) {
        console.error("Unable to generate report:", err);
  
        return res.status(500).json({success: false, message: "Unable to generate the report."});
      }
    }
  );


module.exports = router;