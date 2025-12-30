# Google Sheets Setup (Automated Mode)

In this version, the system operates **ONLY** based on the "Time" sheet for schedule.

## 1. Create the Required Tabs

### Sheet: "Time"
Headers: `Day`, `Starttime`, `Endtime`, `Status`
- **Day**: Sunday, Monday, etc.
- **Starttime/Endtime**: 24h format (e.g., 07:00, 16:30)
- **Status**: `ON` to allow dismissal, `OFF` to pause it.

### Sheet: "Students"
Headers: `id`, `nameEn`, `nameAr`, `grade`, `className`, `status`, `time`

### Sheet: "Settings"
Headers: `ExamMode`, `DismissalActive`, `AutoScheduleEnabled`
- **ExamMode**: ON/OFF
- **AutoScheduleEnabled**: Should be ON.

### Sheet: "Admins"
Headers: `Username`, `Password`, `Roll`, `status`, `time`
- **Roll**: `Admin` or `User`.

## 2. Apps Script Logic
Ensure your Apps Script `doGet` maps the `Time` sheet data correctly into a JSON object. The app sends `action` parameters: `getStudents`, `getAdmins`, `getSettings`, `updateStatus`, `updateSetting`, `resetAll`.