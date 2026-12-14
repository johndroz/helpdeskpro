# helpdeskpro

## Installation and Setup

### Requirements

HelpDeskPro requires the **LTS version 22 or greater of Node.js**.

Download Node.js from:

https://nodejs.org/

Select the **LTS** download for your operating system. The Node.js installer also installs npm, so npm does not need to be downloaded separately.

---

### Windows Setup

1. Download and install the **LTS version of Node.js** from https://nodejs.org/.
2. Download the HelpDeskPro project.
3. Extract the downloaded ZIP file.
4. Open the extracted project folder.
5. Click the folder’s address bar, type `cmd`, and press **Enter**.
6. In the Command Prompt window, run:

   ```cmd
   npm run setup
   ```

7. After setup finishes, start the application:

   ```cmd
   npm start
   ```

8. Open a web browser and visit:

   http://localhost:3000

---

### macOS Setup

1. Download and install the **LTS version of Node.js** from https://nodejs.org/.
2. Download the HelpDeskPro project.
3. Extract the downloaded ZIP file.
4. Open **Terminal**.
5. Type `cd `, including the space after `cd`.
6. Drag the extracted project folder into the Terminal window and press **Enter**.
7. Run the setup command:

   ```bash
   npm run setup
   ```

8. After setup finishes, start the application:

   ```bash
   npm start
   ```

9. Open a web browser and visit:

   http://localhost:3000

---

## Stopping the Application

Return to the Command Prompt or Terminal window where the application is running and press:

```text
Ctrl + C
```

---

## Starting the Application Again

Open the project folder in Command Prompt or Terminal and run:

```bash
npm start
```

You do not need to run `npm run setup` every time you start the application.

Only run `npm run setup` again if you need to reinstall the project dependencies or recreate the sample database.