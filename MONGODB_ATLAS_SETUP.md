# MongoDB Atlas Setup Guide

## Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account (or log in if you already have one)

## Step 2: Create a Cluster
1. Click "Build a Database" or "Create" button
2. Choose the **FREE** tier (M0)
3. Select a cloud provider and region (choose one closest to you)
4. Click "Create Cluster"
5. Wait for the cluster to be created (takes a few minutes)

## Step 3: Create Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username and generate a secure password (SAVE THIS PASSWORD!)
5. Set user privileges to "Read and write to any database"
6. Click "Add User"

## Step 4: Whitelist Your IP Address
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your specific IP
4. Click "Confirm"

## Step 5: Get Your Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" and version "5.5 or later"
5. Copy the connection string (looks like: `mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

## Step 6: Update Your .env File
1. Open the `.env` file in your project root
2. Replace the `MONGODB_URI` value with your connection string
3. Replace `<username>` with your database username
4. Replace `<password>` with your database password
5. Replace `<cluster-url>` with your cluster URL (or keep the full connection string as-is)
6. Make sure the database name is `careconnect` at the end

Example:
```
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/careconnect?retryWrites=true&w=majority
```

## Step 7: Test the Connection
1. Restart your Node.js server
2. You should see "✅ MongoDB Connected" in the console
3. If you see an error, check:
   - Your username and password are correct
   - Your IP address is whitelisted
   - The connection string is properly formatted

## Important Notes:
- Never commit your `.env` file to Git (it should be in `.gitignore`)
- Keep your database password secure
- The free tier has some limitations but is perfect for development

