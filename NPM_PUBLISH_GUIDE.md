# npm Publishing Guide

## Prerequisites

✅ npm account (https://www.npmjs.com/signup)
✅ GitHub account
✅ Node.js 18.17.0+
✅ Package built successfully

---

## Step 1: Login to npm

```bash
npm login
```

Follow the browser-based login instructions. You'll need to:
1. Enter your npm username
2. Enter your password
3. Enter your email
4. Enable 2FA (if prompted)

**Verify login:**
```bash
npm whoami
```

Should show your npm username.

---

## Step 2: Setup Git Repository

### 2.1 Initialize git

```bash
cd custom-nodes/ResettableTimer
git init
```

### 2.2 Add all files

```bash
git add .
```

### 2.3 Make initial commit

```bash
git commit -m "Initial commit: Resettable Timer Node v1.0.0"
```

### 2.4 Create GitHub repository

1. Go to: https://github.com/new
2. Repository name: `n8n-nodes-resettabletimer`
3. Description: `A timer node for n8n with auto-reset on new input`
4. **Public** (Must be public for n8n community nodes)
5. Don't initialize with README/LICENSE
6. Click "Create repository"

### 2.5 Push to GitHub

Replace `YOUR_GITHUB_USERNAME`:

```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/n8n-nodes-resettabletimer.git
git branch -M main
git push -u origin main
```

---

## Step 3: Update README with npm badge

Add this to the top of README.md:

```markdown
[![npm version](https://badge.fury.io/js/n8n-nodes-resettabletimer.svg)](https://www.npmjs.com/package/n8n-nodes-resettabletimer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# Resettable Timer Node for n8n
...
```

Commit this change:
```bash
git add README.md
git commit -m "Add npm badges"
git push
```

---

## Step 4: Pre-Publish Checklist

Before publishing, verify:

✅ **Logged in to npm**
```bash
npm whoami
```

✅ **Package name is unique**
```bash
npm view n8n-nodes-resettabletimer
# Should return 404 Not Found (good!)
```

✅ **Package is built**
```bash
npm run build
```

✅ **All required files are included**
Check package.json `"files"` array includes `"dist"`

✅ **Package.json is valid**
```bash
npm pack --dry-run
```

✅ **No linting errors**
```bash
npm run lint
```

✅ **Tests pass** (if applicable)
```bash
npm test
```

---

## Step 5: Publish to npm

### 5.1 Publish (first time)

```bash
npm publish
```

Expected output:
```
npm notice
npm notice 📦  n8n-nodes-resettabletimer@1.0.0
npm notice === Tarball Contents ===
npm notice 1.2kB  dist/credentials/index.d.ts
npm notice ...
npm notice === Tarball Details ===
npm notice name:          n8n-nodes-resettabletimer
npm notice version:       1.0.0
npm notice total files:   X
npm notice
npm notice Publishing to https://registry.npmjs.org/
+ n8n-nodes-resettabletimer@1.0.0
```

### 5.2 Verify published package

Visit: https://www.npmjs.com/package/n8n-nodes-resettabletimer

Or check via CLI:
```bash
npm view n8n-nodes-resettabletimer
```

---

## Step 6: Create GitHub Release (Optional)

1. Go to: https://github.com/YOUR_GITHUB_USERNAME/n8n-nodes-resettabletimer/releases/new
2. Tag version: `v1.0.0`
3. Title: `v1.0.0 - Initial Release`
4. Description:
```markdown
## What's New

- Initial release of Resettable Timer node
- Timer duration support (milliseconds, seconds, minutes, hours)
- Auto-reset on new input functionality
- Advanced features: max restarts, min wait, etc.
- Comprehensive documentation and examples
```

5. Check "Set as the latest release"
6. Click "Publish release"

---

## Step 7: Submit to n8n Community Nodes (Optional)

To make it available in n8n's community nodes registry:

1. Go to: https://community.n8n.io/
2. Login with your n8n account
3. Submit your package:
   - Name: `n8n-nodes-resettabletimer`
   - Package URL: `https://www.npmjs.com/package/n8n-nodes-resettabletimer`
   - Repository: `https://github.com/YOUR_GITHUB_USERNAME/n8n-nodes-resettabletimer`
   - Description: `Timer node with auto-reset on new input for debouncing, idle detection, batch processing`
   - Category: Core
   - Logo: Upload an icon

Wait for review and approval.

---

## Troubleshooting

### Error: "You do not have permission to publish..."
**Cause:** Package name is taken by someone else

**Solution:**
```bash
# Check who owns the package
npm view n8n-nodes-resettabletimer

# If taken, use a different name
# Edit package.json and change:
# "name": "n8n-nodes-resettabletimer-YOURUSERNAME"
```

### Error: "401 Unauthorized"
**Cause:** Not logged in or token expired

**Solution:**
```bash
npm logout
npm login
```

### Error: "E404 404 Not Found"
**Cause:** Package name doesn't exist (during npm view)

**Solution:** This is expected before first publish! It's a good thing.

### Error: "Package contains vulnerabilities"
**Cause:** Security issues in dependencies

**Solution:**
```bash
npm audit fix
npm publish
```

### Error: "No README.md found"
**Cause:** README not included in package

**Solution:** Ensure `"files"` in package.json includes README.md:
```json
"files": [
  "dist",
  "README.md",
  "LICENSE",
  "CHANGELOG.md"
]
```

### Package published but not working
**Cause:** dist folder missing or incorrect

**Solution:**
```bash
npm run build
# Verify dist folder exists and has .js files
npm publish --force
```

---

## Future Updates

After initial publish, to update:

### 1. Update version in package.json

```bash
npm version patch   # 1.0.0 -> 1.0.1
npm version minor   # 1.0.0 -> 1.1.0
npm version major   # 1.0.0 -> 2.0.0
```

### 2. Build and publish

```bash
npm run build
npm publish
```

### 3. Tag and push to GitHub

```bash
git add .
git commit -m "v1.0.1 - Bug fixes"
git tag v1.0.1
git push origin main --tags
```

### 4. Create new GitHub release

Go to GitHub Releases and create a new release for the tag.

---

## Best Practices

✅ **Semantic Versioning** - Follow semver (MAJOR.MINOR.PATCH)
✅ **Changelog** - Keep CHANGELOG.md updated
✅ **Testing** - Test thoroughly before publishing
✅ **Documentation** - Keep README updated
✅ **License** - Choose appropriate license
✅ **Public Repo** - Keep GitHub repo public for transparency
✅ **Security** - Fix vulnerabilities promptly

---

## Next Steps

After publishing:

1. ✅ Verify package is installable:
   ```bash
   npx n8n-nodes-resettabletimer
   ```

2. ✅ Test installation in n8n:
   - Go to n8n > Settings > Community Nodes
   - Install: `n8n-nodes-resettabletimer`
   - Verify node appears in node list

3. ✅ Share with community:
   - Post in n8n forum
   - Share on Twitter/LinkedIn
   - Add to awesome-n8n lists

4. ✅ Monitor feedback:
   - Watch GitHub issues
   - Check npm downloads
   - Respond to questions

---

## Resources

- [npm Documentation](https://docs.npmjs.com/)
- [npm Publishing Guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [Semantic Versioning](https://semver.org/)
- [n8n Community Nodes](https://community.n8n.io/)
- [n8n Node Development](https://docs.n8n.io/integrations/creating-nodes/overview/)

---

**Ready to publish?** Follow the steps above! 🚀
