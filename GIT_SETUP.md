# Git Setup Guide for npm Publishing

## 1. Initialize Git Repository

```bash
cd custom-nodes/ResettableTimer
git init
```

## 2. Create .gitignore (already created)

## 3. Initial Commit

```bash
git add .
git commit -m "Initial commit: Resettable Timer Node v1.0.0"
```

## 4. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `n8n-nodes-resettabletimer`
3. Description: `A timer node for n8n with auto-reset on new input`
4. Public or Private: **Public** (required for npm community nodes)
5. Don't initialize with README (we already have one)
6. Click "Create repository"

## 5. Connect Local to Remote

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/n8n-nodes-resettabletimer.git
git branch -M main
git push -u origin main
```

## 6. Add README Badge to README.md

Edit README.md to add npm badge at the top:

```markdown
# Resettable Timer Node for n8n

[![npm version](https://badge.fury.io/js/n8n-nodes-resettabletimer.svg)](https://www.npmjs.com/package/n8n-nodes-resettabletimer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
```

## 7. Verify Repository Structure

Before publishing, make sure:
- ✅ All files are committed
- ✅ Repository is public
- ✅ README.md exists and is informative
- ✅ License file exists
- ✅ Package has been built (dist folder exists)

## 8. Create GitHub Release (Optional but recommended)

After pushing to GitHub:

1. Go to repository > Releases
2. Click "Create a new release"
3. Tag version: `v1.0.0`
4. Release title: `v1.0.0 - Initial Release`
5. Description: Copy from CHANGELOG.md
6. Click "Publish release"
