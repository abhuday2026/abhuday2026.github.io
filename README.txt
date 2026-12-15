ABHYUDAY 2026 — WEBSITE STARTER

Files:
- index.html : homepage
- style.css  : colours, layout and responsive design
- script.js  : small-screen navigation
- assets/    : put your images here

ADD YOUR THREE IMAGE FILES
Copy these files into the assets folder, keeping the exact spelling:
  Abhday-p1.jpg
  Abhday-p2.jpg
  logo.png

The homepage expects those exact filenames. The first image is used as the cover;
the second is used as the contents page; logo.png appears in the header and browser tab.

PREVIEW LOCALLY
1. Open Terminal and cd into this folder.
2. Run:  python3 -m http.server 8000
3. Open: http://localhost:8000

PUBLISH TO GITHUB
After you have previewed the page and added the images, from this folder run:

  git init
  git branch -M main
  git remote add origin https://github.com/abhuday2026/abhuday2026.github.io.git
  git add .
  git commit -m "Create Abhyuday Golden Jubilee website"
  git push -u origin main

If Git says a remote named origin already exists, inspect it with:
  git remote -v
Do not overwrite it until you confirm it points to the intended repository.

Then on GitHub:
1. Open the repository Settings → Pages.
2. Under Build and deployment, choose "Deploy from a branch".
3. Select branch "main" and folder "/ (root)", then Save.
4. Wait for the Pages deployment to finish.

Your site will be:
  https://abhuday2026.github.io/

This is a starter homepage. Add actual school history, messages, contents and articles
only when the approved text and photographs are ready.
