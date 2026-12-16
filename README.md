# HelpDeskPro

HelpDeskPro is a web-based help desk application for submitting, tracking, assigning, and managing IT support tickets.

## System Requirements

HelpDeskPro uses Node.js packages that may need to compile native code during installation. Install the following requirements **before** running `npm run setup`.

### Windows

- **Node.js version 22 or later** (the LTS release is recommended)
- **Python 3**
- **Microsoft Visual Studio Build Tools 2022** with the **Desktop development with C++** workload
- A current web browser

The full Visual Studio IDE and Visual Studio Code are not required. When installing Visual Studio Build Tools, select **Desktop development with C++** in the Workloads tab and keep its recommended components selected.

### macOS

- **Node.js version 22 or later** (the LTS release is recommended)
- **Python 3**
- **Xcode Command Line Tools**
- A current web browser

No separate SQLite installation is required on either operating system.

## Windows Setup

1. Download and install **Node.js version 22 or later** from [nodejs.org](https://nodejs.org/en/download). Select the Windows Installer and accept the default installation options.
2. Download and install **Python 3** from [python.org](https://www.python.org/downloads/windows/). During installation, select **Add Python to PATH**.
3. Download [Visual Studio Build Tools 2022](https://visualstudio.microsoft.com/visual-cpp-build-tools/). Open the installer, select the **Desktop development with C++** workload, and then select **Install**.
4. Restart Windows after the installations finish. This ensures that the new commands are available in Command Prompt.
5. Extract the submitted `HelpDeskPro.zip` file.
6. Open the extracted `HelpDeskPro` folder in File Explorer.
7. Click the File Explorer address bar, type `cmd`, and press **Enter**. A Command Prompt will open in the correct folder.
8. Verify that Node.js, npm, and Python are installed:

   ```bash
   node --version
   npm --version
   python --version
   ```

   The Node.js version must be `v22` or higher. If `python` is not recognized, try `py --version` instead.

9. Set up the application:

   ```bash
   npm run setup
   ```

10. Start the application:

   ```bash
   npm start
   ```

11. Open [http://localhost:3000](http://localhost:3000) in a web browser.

Keep the Command Prompt open while using the application.

## macOS Setup

1. Download and install **Node.js version 22 or later** from [nodejs.org](https://nodejs.org/en/download). Select the macOS Installer and follow the installation prompts.
2. Install Python 3 from [python.org](https://www.python.org/downloads/macos/).
3. Open Terminal and install the Xcode Command Line Tools:

   ```bash
   xcode-select --install
   ```

4. Double-click the submitted `HelpDeskPro.zip` file to extract it.
5. Open Terminal. It can be found by pressing **Command + Space**, typing `Terminal`, and pressing **Enter**.
6. Type `cd` followed by a space, drag the extracted `HelpDeskPro` folder into the Terminal window, and press **Enter**.
7. Verify that Node.js, npm, and Python are installed:

   ```bash
   node --version
   npm --version
   python3 --version
   ```

   The Node.js version must be `v22` or higher.

8. Set up the application:

   ```bash
   npm run setup
   ```

9. Start the application:

   ```bash
   npm start
   ```

10. Open [http://localhost:3000](http://localhost:3000) in a web browser.

Keep Terminal open while using the application.

## Sample Accounts

| Role | Username | Password |
| --- | --- | --- |
| Employee | `ava.martinez` | `test123!` |
| IT Staff | `marcus.reed` | `test123!` |

## Stopping and Restarting the Application

To stop the application, return to Command Prompt or Terminal and press **Ctrl+C**.

After the initial setup, you do not need to run `npm run setup` again. Open Command Prompt or Terminal in the `HelpDeskPro` folder and run:

```bash
npm start
```

