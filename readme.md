# 🕋 GiveWithHaji

**GiveWithHaji** is a web platform designed to connect generous donors with individuals who cannot afford to perform **Hajj or Umrah**.  
It provides a transparent and efficient donation management system — where seekers can apply for help, admins review applications, and donors contribute with confidence while tracking progress in real time.

---

## 🌟 Features Overview

### 🧑‍💼 Seeker (Applicant)
- Fill out an **application form** to request financial assistance for Hajj or Umrah.
- Receive notifications upon **admin review or approval**.
- View application status and updates directly from their **dashboard**.

### 💰 Donor
- Create an account and browse **approved seekers**.
- Make **secure donations** to verified applicants.
- Access a **personal donor dashboard** to:
  - Track donation history.
  - View the impact of their contributions.
  - Get updates about the seekers they’ve helped.

### 🛡️ Admin
- Review and approve/reject seeker applications.
- Manage users (seekers and donors).
- Oversee donation transactions.
- Ensure transparency across the platform.

---

## ⚙️ Flow of the Application

1. **Seeker Registration**
   - A user signs up as a **Seeker** and submits an application form with personal and Hajj/Umrah details.

2. **Admin Review**
   - The **Admin** reviews all applications.
   - Only approved applications are made visible to donors.

3. **Donor Interaction**
   - A **Donor** registers/logs in and views the list of approved seekers.
   - Donor makes a **one-time or recurring donation**.

4. **Dashboard Updates**
   - Donors can monitor the progress of their donations.
   - Admin can manage all entities and oversee the donation flow.

---

## 🔐 User Roles

| Role   | Capabilities |
|--------|---------------|
| **Seeker** | Submit applications |
| **Donor** | Donate to approved seekers, view updates |
| **Admin** | Manage all users, approve seekers, monitor donations |

---

## 🧩 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React.js + Tailwind CSS |
| **Backend** | Node.js + Express.js |
| **Database** | MongoDB (Atlas Cluster) |
| **Deployment** | Coolify  |
| **Authentication** | JWT-based login for Seeker, Donor, and Admin |
| **Payments** | Stripe |


## Running app

install node modules on both folders server and client
run (npm run dev) on client terminal
run (npm start) on server terminal