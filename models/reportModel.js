const db = require("../db/db");

const SYSTEM_USER_ID = 7;
const TICKET_CREATED = "TICKET CREATED";
const STATUS_PREFIX = "TICKET STATUS UPDATE: ";

function countSubmittedTickets(startDate, endDate) {
  const statement = db.prepare(`
    WITH creation_events AS (
      SELECT
        ticket_id,
        MIN(created_at) AS created_at
      FROM comments
      WHERE user_id = ?
        AND comment_text = ?
      GROUP BY ticket_id
    )
    SELECT COUNT(*) AS submitted_count
    FROM tickets
    JOIN creation_events
      ON creation_events.ticket_id = tickets.id
    WHERE date(creation_events.created_at, 'localtime')
          BETWEEN date(?) AND date(?)
  `);

  const result = statement.get(
    SYSTEM_USER_ID,
    TICKET_CREATED,
    startDate,
    endDate
  );

  return result.submitted_count;
}

function countTicketsByCategory(startDate, endDate) {
  const statement = db.prepare(`
    WITH creation_events AS (
      SELECT
        ticket_id,
        MIN(created_at) AS created_at
      FROM comments
      WHERE user_id = ?
        AND comment_text = ?
      GROUP BY ticket_id
    ),
    range_tickets AS (
      SELECT
        tickets.id,
        tickets.category_id
      FROM tickets
      JOIN creation_events
        ON creation_events.ticket_id = tickets.id
      WHERE date(creation_events.created_at, 'localtime')
            BETWEEN date(?) AND date(?)
    )
    SELECT
      categories.name AS category_name,
      COUNT(range_tickets.id) AS ticket_count
    FROM categories
    LEFT JOIN range_tickets
      ON range_tickets.category_id = categories.id
    GROUP BY categories.id, categories.name
    ORDER BY categories.name
  `);

  return statement.all(
    SYSTEM_USER_ID,
    TICKET_CREATED,
    startDate,
    endDate
  );
}

function calculateAverageResolutionTime(startDate, endDate) {
  const statement = db.prepare(`
    WITH creation_events AS (
      SELECT
        ticket_id,
        MIN(created_at) AS created_at
      FROM comments
      WHERE user_id = ?
        AND comment_text = ?
      GROUP BY ticket_id
    ),
    status_events AS (
      SELECT
        ticket_id,

        MAX(
          CASE
            WHEN comment_text = ?
            THEN created_at
          END
        ) AS final_resolved_at,

        MAX(
          CASE
            WHEN comment_text IN (?, ?)
            THEN created_at
          END
        ) AS last_unresolved_at

      FROM comments
      WHERE user_id = ?
        AND comment_text LIKE ?
      GROUP BY ticket_id
    ),
    resolved_tickets AS (
      SELECT
        tickets.id,
        creation_events.created_at,
        status_events.final_resolved_at
      FROM tickets
      JOIN creation_events
        ON creation_events.ticket_id = tickets.id
      JOIN status_events
        ON status_events.ticket_id = tickets.id
      WHERE date(creation_events.created_at, 'localtime')
            BETWEEN date(?) AND date(?)

        AND tickets.status IN ('Resolved', 'Closed')

        AND status_events.final_resolved_at IS NOT NULL

        AND (
          status_events.last_unresolved_at IS NULL
          OR status_events.final_resolved_at >
             status_events.last_unresolved_at
        )

        AND status_events.final_resolved_at >=
            creation_events.created_at
    )
    SELECT
      COUNT(*) AS resolved_count,
      ROUND(
        AVG(
          (
            julianday(final_resolved_at) -
            julianday(created_at)
          ) * 24
        ),
        2
      ) AS average_resolution_hours
    FROM resolved_tickets
  `);

  return statement.get(
    SYSTEM_USER_ID,
    TICKET_CREATED,
    `${STATUS_PREFIX}Resolved`,
    `${STATUS_PREFIX}Open`,
    `${STATUS_PREFIX}In Progress`,
    SYSTEM_USER_ID,
    `${STATUS_PREFIX}%`,
    startDate,
    endDate
  );
}

function generateReport(startDate, endDate) {
  const resolution = calculateAverageResolutionTime(
    startDate,
    endDate
  );

  return {
    startDate,
    endDate,
    submittedCount: countSubmittedTickets(
      startDate,
      endDate
    ),
    resolvedCount: resolution.resolved_count,
    averageResolutionHours:
      resolution.average_resolution_hours,
    categoryCounts: countTicketsByCategory(
      startDate,
      endDate
    )
  };
}

module.exports = {
  countSubmittedTickets,
  countTicketsByCategory,
  calculateAverageResolutionTime,
  generateReport
};