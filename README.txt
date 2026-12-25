GAYATRI'S PORTFOLIO - EDIT & DEPLOY

FILES
  index.html    -> all text/content (open in VS Code, use Ctrl+F to find text and change it)
  styles.css    -> colours, fonts, layout
  script.js     -> menu, animations, contact form (email is at the top)
  images/       -> your photos (keep the same file names to replace a photo)
  Gayatri_Khatkale_Resume.pdf -> your resume (replace with a new PDF of the SAME name)

PREVIEW
  Double-click index.html (opens in browser). Needs internet for fonts.

DEPLOY / UPDATE (Netlify)
  1. app.netlify.com/drop  (first time)  - drag this whole folder.
  2. To update later: Netlify -> your site -> Deploys -> drag the folder again.

ASK-ABOUT-GAYATRI ASSISTANT
  agent-data.js -> the answers. Edit the text inside "a:" to change an answer. Add new questions by copying one block.
  agent.css     -> its colours/look.   agent.js -> how it works (no need to touch).
  It answers from agent-data.js only (works offline, no API key). Unknown questions -> asks visitor to email.
  OPTIONAL real-AI mode: netlify/functions/ask.js (needs GitHub deploy + GEMINI_API_KEY). Not needed for normal use.


MEET GAYATRI AI (updated)
  - Floating button bottom-right opens a glass sidebar. Clear button resets the chat.
  - Edit answers/questions in agent-data.js only. Unknown questions get: 'not currently listed in Gayatri's portfolio'.
  - No API key is used in the browser. netlify/functions/ask.js is an OPTIONAL real-AI template (untested).
