-- HelpDeskPro sample data
--
-- Development login password for every Employee and IT_Staff account: test123!
-- The system service account uses the IT_Staff role because Admin functionality
-- is not currently implemented. The application should identify it by username.
--
-- This script replaces existing application data. Run it against an existing
-- database after the schema has been created:
--   sqlite3 db/helpdeskpro.db < db/seed.sql

PRAGMA foreign_keys = OFF;
BEGIN TRANSACTION;

DELETE FROM ticket_status_history;
DELETE FROM comments;
DELETE FROM tickets;
DELETE FROM categories;
DELETE FROM users;
DELETE FROM sqlite_sequence
WHERE name IN ('users', 'categories', 'tickets', 'comments', 'ticket_status_history');

-- Passwords are intentionally stored as plain text for this development seed.
INSERT INTO users (id, username, password_hash, role, email) VALUES
  (7, 'system', 'test123!', 'IT_Staff', 'system@helpdeskpro.local'),
  (2, 'ava.martinez', 'test123!', 'Employee', 'ava.martinez@helpdeskpro.local'),
  (3, 'liam.chen', 'test123!', 'Employee', 'liam.chen@helpdeskpro.local'),
  (4, 'sophia.patel', 'test123!', 'Employee', 'sophia.patel@helpdeskpro.local'),
  (5, 'noah.williams', 'test123!', 'Employee', 'noah.williams@helpdeskpro.local'),
  (6, 'emma.thompson', 'test123!', 'Employee', 'emma.thompson@helpdeskpro.local'),
  (1, 'ethan.rodriguez', 'test123!', 'Employee', 'ethan.rodriguez@helpdeskpro.local'),
  (8, 'olivia.brown', 'test123!', 'Employee', 'olivia.brown@helpdeskpro.local'),
  (9, 'mason.kim', 'test123!', 'Employee', 'mason.kim@helpdeskpro.local'),
  (10, 'isabella.davis', 'test123!', 'Employee', 'isabella.davis@helpdeskpro.local'),
  (11, 'lucas.anderson', 'test123!', 'Employee', 'lucas.anderson@helpdeskpro.local'),
  (12, 'mia.garcia', 'test123!', 'Employee', 'mia.garcia@helpdeskpro.local'),
  (13, 'logan.wilson', 'test123!', 'Employee', 'logan.wilson@helpdeskpro.local'),
  (14, 'amelia.johnson', 'test123!', 'Employee', 'amelia.johnson@helpdeskpro.local'),
  (15, 'jackson.lee', 'test123!', 'Employee', 'jackson.lee@helpdeskpro.local'),
  (16, 'harper.moore', 'test123!', 'Employee', 'harper.moore@helpdeskpro.local'),
  (17, 'aiden.taylor', 'test123!', 'Employee', 'aiden.taylor@helpdeskpro.local'),
  (18, 'evelyn.clark', 'test123!', 'Employee', 'evelyn.clark@helpdeskpro.local'),
  (19, 'elijah.harris', 'test123!', 'Employee', 'elijah.harris@helpdeskpro.local'),
  (20, 'abigail.lewis', 'test123!', 'Employee', 'abigail.lewis@helpdeskpro.local'),
  (21, 'james.walker', 'test123!', 'Employee', 'james.walker@helpdeskpro.local'),
  (22, 'ella.hall', 'test123!', 'Employee', 'ella.hall@helpdeskpro.local'),
  (23, 'benjamin.young', 'test123!', 'Employee', 'benjamin.young@helpdeskpro.local'),
  (24, 'scarlett.king', 'test123!', 'Employee', 'scarlett.king@helpdeskpro.local'),
  (25, 'henry.wright', 'test123!', 'Employee', 'henry.wright@helpdeskpro.local'),
  (26, 'grace.scott', 'test123!', 'Employee', 'grace.scott@helpdeskpro.local'),
  (27, 'daniel.green', 'test123!', 'Employee', 'daniel.green@helpdeskpro.local'),
  (28, 'chloe.adams', 'test123!', 'Employee', 'chloe.adams@helpdeskpro.local'),
  (29, 'sebastian.baker', 'test123!', 'Employee', 'sebastian.baker@helpdeskpro.local'),
  (30, 'lily.nelson', 'test123!', 'Employee', 'lily.nelson@helpdeskpro.local'),
  (31, 'matthew.hill', 'test123!', 'Employee', 'matthew.hill@helpdeskpro.local'),
  (32, 'zoey.campbell', 'test123!', 'Employee', 'zoey.campbell@helpdeskpro.local'),
  (33, 'samuel.mitchell', 'test123!', 'Employee', 'samuel.mitchell@helpdeskpro.local'),
  (34, 'hannah.roberts', 'test123!', 'Employee', 'hannah.roberts@helpdeskpro.local'),
  (35, 'david.carter', 'test123!', 'Employee', 'david.carter@helpdeskpro.local'),
  (36, 'layla.phillips', 'test123!', 'Employee', 'layla.phillips@helpdeskpro.local'),
  (37, 'joseph.evans', 'test123!', 'Employee', 'joseph.evans@helpdeskpro.local'),
  (38, 'nora.turner', 'test123!', 'Employee', 'nora.turner@helpdeskpro.local'),
  (39, 'owen.torres', 'test123!', 'Employee', 'owen.torres@helpdeskpro.local'),
  (40, 'riley.parker', 'test123!', 'Employee', 'riley.parker@helpdeskpro.local'),
  (41, 'wyatt.collins', 'test123!', 'Employee', 'wyatt.collins@helpdeskpro.local'),
  (42, 'victoria.edwards', 'test123!', 'Employee', 'victoria.edwards@helpdeskpro.local'),
  (43, 'john.morris', 'test123!', 'Employee', 'john.morris@helpdeskpro.local'),
  (44, 'penelope.rogers', 'test123!', 'Employee', 'penelope.rogers@helpdeskpro.local'),
  (45, 'julian.cook', 'test123!', 'Employee', 'julian.cook@helpdeskpro.local'),
  (46, 'stella.morgan', 'test123!', 'Employee', 'stella.morgan@helpdeskpro.local'),
  (47, 'leo.bell', 'test123!', 'Employee', 'leo.bell@helpdeskpro.local'),
  (48, 'audrey.murphy', 'test123!', 'Employee', 'audrey.murphy@helpdeskpro.local'),
  (49, 'isaac.bailey', 'test123!', 'Employee', 'isaac.bailey@helpdeskpro.local'),
  (50, 'lucy.rivera', 'test123!', 'Employee', 'lucy.rivera@helpdeskpro.local'),
  (51, 'gabriel.cooper', 'test123!', 'Employee', 'gabriel.cooper@helpdeskpro.local'),
  (52, 'alex.morgan', 'test123!', 'IT_Staff', 'alex.morgan@helpdeskpro.local'),
  (53, 'priya.shah', 'test123!', 'IT_Staff', 'priya.shah@helpdeskpro.local'),
  (54, 'marcus.reed', 'test123!', 'IT_Staff', 'marcus.reed@helpdeskpro.local'),
  (55, 'elena.garcia', 'test123!', 'IT_Staff', 'elena.garcia@helpdeskpro.local');

INSERT INTO categories (id, name, description) VALUES
  (1, 'Hardware', 'Physical computers, monitors, peripherals, and office equipment.'),
  (2, 'Software', 'Installed applications, operating systems, and software errors.'),
  (3, 'Network', 'Wired, wireless, VPN, and general connectivity issues.'),
  (4, 'Access Control', 'Account access, passwords, permissions, and authentication.'),
  (5, 'Email & Messaging', 'Email, calendars, distribution lists, and messaging tools.');

-- A template pool keeps the 150-ticket data varied while remaining readable.
CREATE TEMP TABLE seed_ticket_templates (
  template_id INTEGER PRIMARY KEY,
  category_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  priority TEXT NOT NULL
);

INSERT INTO seed_ticket_templates VALUES
  (1, 1, 'Laptop will not power on', 'The laptop does not respond to the power button, even after trying another approved charger and wall outlet.', 'High'),
  (2, 1, 'External monitor flickers', 'The secondary monitor flickers intermittently and briefly loses its display connection during normal use.', 'Medium'),
  (3, 1, 'Docking station not detected', 'USB devices and both monitors stopped connecting through the docking station after this morning''s startup.', 'Medium'),
  (4, 1, 'Keyboard keys are unresponsive', 'Several keys on the assigned keyboard no longer register consistently, which is slowing down data entry.', 'Low'),
  (5, 1, 'Printer repeatedly jams', 'The third-floor printer reports a paper jam after every few pages even after the paper path is cleared.', 'Medium'),
  (6, 1, 'Laptop battery drains quickly', 'The battery now lasts less than one hour on a full charge and the device must remain connected to power.', 'Low'),
  (7, 2, 'Accounting application crashes at launch', 'The accounting client closes immediately after sign-in and displays an unexpected application error.', 'High'),
  (8, 2, 'Spreadsheet macros are disabled', 'A trusted monthly reporting workbook opens, but its required macros remain disabled after selecting Enable Content.', 'Medium'),
  (9, 2, 'PDF editor fails to save', 'The PDF editor displays an access error when saving changes to files in the department shared folder.', 'Medium'),
  (10, 2, 'Required application is missing', 'The replacement laptop does not have the approved project scheduling application needed for current assignments.', 'Low'),
  (11, 2, 'Operating system update failed', 'The latest managed update repeatedly fails during installation and rolls back after the computer restarts.', 'Medium'),
  (12, 2, 'Browser freezes on internal portal', 'The browser becomes unresponsive when uploading an attachment to the internal purchasing portal.', 'Medium'),
  (13, 3, 'Unable to connect to office Wi-Fi', 'The laptop sees the corporate wireless network but cannot complete the connection from the west conference rooms.', 'High'),
  (14, 3, 'VPN disconnects during remote work', 'The VPN disconnects several times each hour, interrupting access to shared drives and internal applications.', 'High'),
  (15, 3, 'Shared drive is unavailable', 'The department shared drive cannot be opened, although normal websites and email remain available.', 'Critical'),
  (16, 3, 'Slow connection in conference room', 'Video calls and shared documents are unusually slow when connected from conference room B.', 'Medium'),
  (17, 3, 'Ethernet connection not recognized', 'The workstation reports that no network cable is connected after the desk was moved to another office.', 'Medium'),
  (18, 3, 'Internal site cannot be reached', 'The intranet home page times out while public websites continue to load normally.', 'High'),
  (19, 4, 'Account locked after password attempts', 'The account was locked after several sign-in attempts and access is needed before the next scheduled meeting.', 'High'),
  (20, 4, 'Access needed for project folder', 'Read and update access is needed for the approved project folder to complete assigned work.', 'Medium'),
  (21, 4, 'Multi-factor prompt not received', 'The verification prompt is not arriving in the authenticator application, preventing access to company resources.', 'High'),
  (22, 4, 'New employee cannot sign in', 'A recently created employee account is recognized but returns an invalid credentials message at sign-in.', 'Critical'),
  (23, 4, 'Permission denied in reporting portal', 'The reporting portal opens, but the quarterly dashboard returns a permission denied message.', 'Medium'),
  (24, 4, 'Password reset link expired', 'The password reset link expired before it could be used and a new reset is required.', 'Low'),
  (25, 5, 'Email is stuck in outbox', 'Messages with and without attachments remain in the outbox and are not delivered to recipients.', 'High'),
  (26, 5, 'Shared calendar is missing', 'The team calendar disappeared from the calendar list after the mail client was restarted.', 'Medium'),
  (27, 5, 'Cannot send to distribution list', 'Messages sent to the department distribution list are rejected with a permissions error.', 'Medium'),
  (28, 5, 'Mail client repeatedly asks for password', 'The desktop mail client prompts for credentials every few minutes despite accepting the password.', 'High'),
  (29, 5, 'Meeting invitations show wrong time', 'New meeting invitations appear one hour later than the organizer''s stated time.', 'Medium'),
  (30, 5, 'Mailbox is near storage limit', 'The mailbox warning indicates that storage is almost full and older messages cannot currently be archived.', 'Low');

-- Generate exactly 150 tickets. Dates span from 180 through 1 day ago,
-- with larger ticket IDs always representing more recently created tickets.
-- Distribution: 45 Open, 30 In Progress, 60 Resolved, and 15 Closed.
WITH RECURSIVE ticket_numbers(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM ticket_numbers WHERE n < 150
)
INSERT INTO tickets (
  id, title, description, status, priority, user_id,
  category_id, assigned_to, created_at
)
SELECT
  n,
  templates.title,
  templates.description,
  CASE
    WHEN n % 10 = 0 THEN 'Closed'
    WHEN n % 10 BETWEEN 1 AND 4 THEN 'Resolved'
    WHEN n % 10 BETWEEN 5 AND 6 THEN 'In Progress'
    ELSE 'Open'
  END,
  templates.priority,
  2 + ((n * 17 - 1) % 50),
  templates.category_id,
  CASE
    WHEN n % 10 BETWEEN 7 AND 9 AND n % 2 = 1 THEN NULL
    ELSE 52 + ((n * 7) % 4)
  END,
  datetime(
    'now',
    printf(
      '-%d hours',
      24 + CAST(((150 - n) * 4296) / 149 AS INTEGER)
    )
  )
FROM ticket_numbers
JOIN seed_ticket_templates AS templates
  ON templates.template_id = 1 + ((n - 1) % 30);

-- Every ticket receives the system-generated creation comment.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  tickets.id,
  (SELECT id FROM users WHERE username = 'system'),
  'TICKET CREATED',
  tickets.created_at,
  0
FROM tickets;

-- Add an occasional employee follow-up to make ticket conversations realistic.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  id,
  user_id,
  CASE id % 4
    WHEN 0 THEN 'I confirmed that the issue still occurs after restarting the computer.'
    WHEN 1 THEN 'This is affecting my current work, but I am available if more details are needed.'
    WHEN 2 THEN 'I can reproduce the problem consistently using the steps in the ticket description.'
    ELSE 'The issue began today and no recent hardware or software changes were made.'
  END,
  datetime(created_at, '+10 minutes'),
  0
FROM tickets
WHERE id % 3 = 0;

-- Assigned tickets receive a system-generated technician assignment comment.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  tickets.id,
  (SELECT id FROM users WHERE username = 'system'),
  'TECHNICIAN ASSIGNMENT: ' || technicians.email,
  datetime(tickets.created_at, '+30 minutes'),
  0
FROM tickets
JOIN users AS technicians ON technicians.id = tickets.assigned_to
WHERE tickets.assigned_to IS NOT NULL;

-- Some currently unassigned tickets were briefly assigned and then returned
-- to the unassigned queue. These comments exercise both assignment formats.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  tickets.id,
  (SELECT id FROM users WHERE username = 'system'),
  'TECHNICIAN ASSIGNMENT: ' || technicians.email,
  datetime(tickets.created_at, '+20 minutes'),
  0
FROM tickets
JOIN users AS technicians ON technicians.id = 52 + ((tickets.id * 7) % 4)
WHERE tickets.assigned_to IS NULL
  AND tickets.id % 20 = 7;

INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  tickets.id,
  (SELECT id FROM users WHERE username = 'system'),
  'TECHNICIAN ASSIGNMENT: Unassigned',
  datetime(tickets.created_at, '+30 minutes'),
  0
FROM tickets
WHERE tickets.assigned_to IS NULL
  AND tickets.id % 20 = 7;

-- Every active or completed ticket receives a technician troubleshooting note.
-- A few assigned Open tickets also receive one, and some notes are internal to
-- exercise that field.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  id,
  assigned_to,
  CASE id % 4
    WHEN 0 THEN 'Initial review completed. I am checking the device and recent configuration changes.'
    WHEN 1 THEN 'I contacted the employee and requested a convenient time for troubleshooting.'
    WHEN 2 THEN 'The reported symptoms were reproduced and the likely cause has been identified.'
    ELSE 'Diagnostic information has been collected and the next troubleshooting step is in progress.'
  END,
  datetime(created_at, '+45 minutes'),
  CASE WHEN id % 8 = 0 THEN 1 ELSE 0 END
FROM tickets
WHERE assigned_to IS NOT NULL
  AND (
    status IN ('In Progress', 'Resolved', 'Closed')
    OR id % 4 = 0
  );

-- Current In Progress, Resolved, and Closed tickets all passed through In Progress.
-- The transition occurs between one and four hours after ticket creation.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  id,
  (SELECT id FROM users WHERE username = 'system'),
  'TICKET STATUS UPDATE: In Progress',
  datetime(created_at, printf('+%d hours', 1 + (id % 4))),
  0
FROM tickets
WHERE status IN ('In Progress', 'Resolved', 'Closed');

-- Resolved and Closed tickets also receive a technician-authored resolution
-- summary 30 minutes before the system records the Resolved status.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  id,
  assigned_to,
  CASE category_id
    WHEN 1 THEN 'Hardware connections and device diagnostics were completed. The affected equipment is now operating normally.'
    WHEN 2 THEN 'The application configuration was corrected and the reported workflow was successfully retested.'
    WHEN 3 THEN 'The network connection was restored and connectivity was verified with the employee.'
    WHEN 4 THEN 'The required account access was restored and the employee confirmed successful sign-in.'
    ELSE 'The email configuration was corrected and message delivery was successfully verified.'
  END,
  datetime(
    created_at,
    printf('+%d hours', 4 + (id % 16)),
    '+30 minutes'
  ),
  0
FROM tickets
WHERE status IN ('Resolved', 'Closed');

-- Resolved and Closed tickets passed through Resolved. Resolution times vary
-- from five to twenty hours after ticket creation for useful report data.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  id,
  (SELECT id FROM users WHERE username = 'system'),
  'TICKET STATUS UPDATE: Resolved',
  datetime(created_at, printf('+%d hours', 5 + (id % 16))),
  0
FROM tickets
WHERE status IN ('Resolved', 'Closed');

-- Closed tickets receive the final status-change comment 21 or 22 hours after
-- creation, which always follows their generated resolution event.
INSERT INTO comments (ticket_id, user_id, comment_text, created_at, is_internal)
SELECT
  id,
  (SELECT id FROM users WHERE username = 'system'),
  'TICKET STATUS UPDATE: Closed',
  datetime(created_at, printf('+%d hours', 21 + (id % 2))),
  0
FROM tickets
WHERE status = 'Closed';

DROP TABLE seed_ticket_templates;

COMMIT;
PRAGMA foreign_keys = ON;

