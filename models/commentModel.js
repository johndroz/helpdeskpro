const db = require("../db/db");

function createComment({
    ticketId,
    userId,
    commentText,
    isInternal = 0
}) {
    const numericTicketId = Number(ticketId);
    const numericUserId = Number(userId);
    const internalValue = Number(isInternal);
    const cleanComment = commentText?.trim();

    if (!Number.isInteger(numericTicketId) || numericTicketId <= 0) {
        throw new Error("A valid ticket ID is required.");
    }

    if (!Number.isInteger(numericUserId) || numericUserId <= 0) {
        throw new Error("A valid user ID is required.");
    }

    if (!cleanComment) {
        throw new Error("Comment text is required.");
    }

    if (cleanComment.length > 1000) {
        throw new Error("Comment text cannot exceed 1000 characters.");
    }

    if (![0, 1].includes(internalValue)) {
        throw new Error("The internal-comment value must be 0 or 1.");
    }

    const statement = db.prepare(`
        INSERT INTO comments (
            ticket_id,
            user_id,
            comment_text,
            is_internal
        )
        VALUES (?, ?, ?, ?)
    `);

    const result = statement.run(
        numericTicketId,
        numericUserId,
        cleanComment,
        internalValue
    );

    return findCommentById(result.lastInsertRowid);
}

/*
 * Find one comment by its ID.
 */
function findCommentById(commentId) {
    const statement = db.prepare(`
        SELECT
            comments.id,
            comments.ticket_id,
            comments.user_id,
            comments.comment_text,
            datetime(comments.created_at, 'localtime') AS created_at,
            comments.is_internal,
            users.email AS user_email
        FROM comments
        JOIN users
            ON users.id = comments.user_id
        WHERE comments.id = ?
    `);

    return statement.get(commentId);
}

/*
 * Find comments associated with a ticket.
 *
 * Public comments are returned by default. Pass true as the second
 * argument when IT staff should also receive internal comments.
 */
function findCommentsByTicketId(
    ticketId,
    includeInternal = false
) {
    let statement;

    if (includeInternal) {
        statement = db.prepare(`
            SELECT
                comments.id,
                comments.ticket_id,
                comments.user_id,
                comments.comment_text,
                datetime(comments.created_at, 'localtime') AS created_at,
                comments.is_internal,
                users.email AS email
            FROM comments
            JOIN users
                ON users.id = comments.user_id
            WHERE comments.ticket_id = ?
            ORDER BY comments.created_at ASC, comments.id ASC
        `);
    } else {
        statement = db.prepare(`
            SELECT
                comments.id,
                comments.ticket_id,
                comments.user_id,
                comments.comment_text,
                datetime(comments.created_at, 'localtime') AS created_at,
                comments.is_internal,
                users.email AS email
            FROM comments
            JOIN users
                ON users.id = comments.user_id
            WHERE comments.ticket_id = ?
              AND comments.is_internal = 0
            ORDER BY comments.created_at ASC, comments.id ASC
        `);
    }

    return statement.all(ticketId);
}

/*
 * Find all comments submitted by a particular user.
 */
function findCommentsByUserId(userId) {
    const statement = db.prepare(`
        SELECT
            comments.id,
            comments.ticket_id,
            comments.user_id,
            comments.comment_text,
            datetime(comments.created_at, 'localtime') AS created_at,
            comments.is_internal,
            users.email AS user_email
        FROM comments
        JOIN users
            ON users.id = comments.user_id
        WHERE comments.user_id = ?
        ORDER BY comments.created_at DESC, comments.id DESC
    `);

    return statement.all(userId);
}

/*
 * Update the text of an existing comment.
 */
function updateComment(commentId, commentText) {
    const cleanComment = commentText?.trim();

    if (!cleanComment) {
        throw new Error("Comment text is required.");
    }

    const statement = db.prepare(`
        UPDATE comments
        SET comment_text = ?
        WHERE id = ?
    `);

    const result = statement.run(
        cleanComment,
        commentId
    );

    if (result.changes === 0) {
        return undefined;
    }

    return findCommentById(commentId);
}

/*
 * Delete a comment.
 */
function deleteComment(commentId) {
    const statement = db.prepare(`
        DELETE FROM comments
        WHERE id = ?
    `);

    const result = statement.run(commentId);

    return result.changes > 0;
}

module.exports = {
    createComment,
    findCommentById,
    findCommentsByTicketId,
    findCommentsByUserId,
    updateComment,
    deleteComment
};