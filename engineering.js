// Each row pairs a tutorial with an original exercise for the same portfolio build.
// Fields are YouTube ID, channel, evening objective and practice.
export const engineering = [
  {
    topic:"Python", title:"Quote Studio", tools:"Python · pytest · Streamlit", videoDay:3,
    goal:"Help an animator price a job. Turn a shot list into frame counts and a sample estimate in UGX.",
    example:"Try a 12-second headphone ad at 24 fps. Use a sample setup fee of UGX 10,000 and three hours at UGX 5,000 per hour.",
    practice:"Show 288 frames and UGX 25,000, reject invalid rates and export a CSV. Include tests, a screenshot and a setup guide.",
    lessons:[
      ["-nh9rCzPJ20","Corey Schafer","Set up your first Python app","Create a folder called quote-studio. In VS Code, run a Python file that prints the name of your headphone ad."],
      ["JP7ITIXGpHk","CS50","Collect a sample brief","Ask for the ad title, duration in seconds and frame rate. Print the three values together for a 12-second test."],
      ["yUrYouDQZL8","Bro Code","Calculate the frame count","Use the calculator example to multiply duration by frame rate. Check that 12 seconds at 24 fps gives 288 frames."],
      ["_b6NgY_pMdw","CS50","Validate the numbers","Require positive whole seconds and fps. Show a clear message when either number is zero or negative."],
      ["9Os0o3wzS_I","Corey Schafer","Estimate a quote in UGX","Write a function that adds a setup fee to hours times an hourly rate. Use fictional whole-shilling amounts. Keep the frame count separate."],
      ["nghuHvKLhJA","Corey Schafer","Print an itemized estimate","Format the setup fee, labor and total with thousands separators. Mark the estimate as a sample and include the ad title."],
      ["-7xg8pGcP6w","CS50","Handle a three-shot ad","Store a duration for each shot in a list. Loop over the shots and check that 3, 5 and 4 seconds total 288 frames at 24 fps."],
      ["LW7g1169v7w","CS50","Handle bad input","Catch a blank or nonnumeric rate without crashing. Reject negative hours and ask for a correction before showing a total."],
      ["q5uM4VKywbA","Corey Schafer","Save a quote as CSV","Write the shot list and estimate to a CSV with named columns. Read it back and check the total against the screen."],
      ["APOPm01BVrk","Corey Schafer","Isolate the app dependencies","Set up a virtual environment. Install pytest and Streamlit there and record the package versions so another person can run the app."],
      ["cHYq1MRoyI0","freeCodeCamp.org","Test the math","Write pytest cases for 288 frames, zero fps and a sample fee of 10,000 plus 3 hours at 5,000 UGX. Expect 25,000 UGX."],
      ["ejQKg0anP-A","Python Tutorials for Digital Humanities","Build the quote form","Turn the command-line prompts into Streamlit fields. Use one button to show frames, hours and total UGX in a browser."],
      ["eJWHFJSjD9E","1littlecoder","Download a client preview","Add a CSV download button. Try a second quote, open the downloaded file and verify it contains only the new sample."],
      ["RGOj5yH7evk","freeCodeCamp.org","Save your first version","Start a local Git repository. Ignore the virtual environment and private exports. Commit the app, tests and one fictional example."],
      ["12trn2NKw5I","WillowSaysWhat?","Package Quote Studio","Write a README with setup steps, the formula and a screenshot. Run the tests from a clean folder and record a 30-second quote walkthrough."]
    ]
  },
  {
    topic:"Semantic search", title:"Shot Finder", tools:"pandas · Sentence Transformers · Streamlit", videoDay:16,
    goal:"Help a director search an animation portfolio by describing a shot. Compare keyword matching with a local embedding model.",
    example:"Use 12 labeled stills. Try “cold drink splash” against a clip described as “citrus soda bursting through water”.",
    practice:"Show three ranked thumbnails. Report precision at three for ten queries, one failure and a link to your sample catalog.",
    lessons:[
      ["QyQwb7ev_x4","AI with Noor","Design a search test","Watch the semantic search demo. Write five requests such as “cold drink splash” and pick matching shots from your animation work or storyboards."],
      ["zmdjNSmRXF4","Corey Schafer","Catalog your shots","Create a CSV for 12 shots with an ID, title, description, category and thumbnail filename. Load it into a pandas DataFrame."],
      ["KdmPHEnPJPs","Corey Schafer","Clean the catalog","Check for duplicate IDs, missing descriptions and empty filenames. Show a useful warning when a row cannot be searched."],
      ["Lw2rlcxScZY","Corey Schafer","Filter by project type","Add filters for product, acting and all shots. Try one category with no results and show a way to clear the filter."],
      ["QUT1VHiLmmI","freeCodeCamp.org","Represent shots as vectors","Make a NumPy row for each shot with three flags for motion, liquid and close-up. Print the matrix shape and look up a shot by ID."],
      ["pgzXzVU4nJQ","Deep Learning with Yacine","Rank similar shots","Calculate cosine similarity between a sample query vector and the shot rows. Sort the scores and handle an all-zero vector."],
      ["ZeQgNhc0vag","Knowledge Center","Create a keyword baseline","Fit a TF-IDF vectorizer on titles and descriptions. Transform each of your five requests and save the top three matches."],
      ["PlQZepYEppQ","Machine Mantra","Suggest related work","Adapt the recommendation example to your shots. Select one shot and show three similar alternatives without repeating the selected one."],
      ["YUsMRrJOPI8","Tech With Mala","Test meaning beyond keywords","Write five more requests that use synonyms. Compare “headset” with “headphones” and predict which keyword searches will miss."],
      ["nZ5j289WN8g","Venelin Valkov","Add semantic search","Encode descriptions and requests with a small local sentence transformer. Rank by similarity and compare with your keyword results."],
      ["7zeAIEPJaoQ","Sven Bosau","Make search interactive","Build a Streamlit search box, category filter and keyword or semantic switch. Test an empty query and a request with no matching category."],
      ["GG6WDeLmw6w","Python Tutorials for Digital Humanities","Show a visual gallery","Display the top three shots in columns with a thumbnail and title. Use your own stills and add a fallback for missing images."],
      ["nF-PQj0k5-o","Python Tutorials for Digital Humanities","Speed up repeat searches","Cache the model and catalog embeddings separately. Time a second search, then edit one description and check that the index refreshes."],
      ["A0K3K4fOvY8","TechViz - The Data Science Guy","Measure search quality","For ten requests, count relevant results among the top three. Average precision at three for both methods and save a query that failed."],
      ["4ATucrptdYA","Coding Professor","Package Shot Finder","Write a case study with a gallery screenshot, your two measured scores and a failed search. Include the sample catalog and instructions to rebuild it."]
    ]
  },
  {
    topic:"Classification", title:"Inbox Sorter", tools:"scikit-learn · Streamlit", videoDay:31,
    goal:"Suggest a category for incoming studio inquiries. Compare two classifiers with a simple baseline and let a person correct the suggestion.",
    example:"Try “Can you make a 10-second bottle ad?” and “I need a character reacting to bad news.” Add an unrelated message.",
    practice:"Demo manual correction. Include fictional training data, a reproducible split, measured results and a confusion matrix.",
    lessons:[
      ["VDg8fCW8LdM","Python Simplified","Define the inbox categories","Adapt the spam filter to a studio inbox. Define product ad, character work and other. Write five fictional inquiries per category with a clear labeling rule."],
      ["M9Itm95JzL0","Keith Galli","Build a labeled dataset","Grow the CSV to at least 20 distinct examples per class. Vary wording and length. Include vague requests and avoid personal details."],
      ["6pP9meuusNw","RoboSathi","Check for data leaks","Remove duplicated messages and fields that reveal the label. Keep rewrites of one template together or drop them before splitting."],
      ["SjOfbbfI2qY","Ryan & Matt Data Science","Set aside a final test","Make a stratified 80/20 split with a fixed seed. Save the split and calculate a baseline that always predicts the most common training class."],
      ["ZiKMIuYidY0","Data School","Convert inquiries to features","Fit a word-count vectorizer on training messages only. Inspect a few phrases and check how unseen words are handled."],
      ["O2L2Uv9pdDA","StatQuest with Josh Starmer","Train a simple classifier","Fit multinomial Naive Bayes to your counts. Try three fresh messages and write down the predictions before looking at the answers."],
      ["yIYKR4sgzI8","StatQuest with Josh Starmer","Compare logistic regression","Fit a second model on the same training data. Compare both predictions for a request that mentions both a product and a character."],
      ["WkqM0ndr42c","Data School","Create one training pipeline","Combine the vectorizer and classifier in a scikit-learn Pipeline. Check that it accepts raw text and returns one category per inquiry."],
      ["fSytzGwwBVw","StatQuest with Josh Starmer","Test across different splits","Run stratified cross-validation on training data only. Compare mean macro F1 for both pipelines and keep your final test data untouched."],
      ["Gol_qOgRqfA","Data School","Tune the winning model","Compare single words against one- and two-word phrases using grid search on the training set. Save the selected settings."],
      ["Kdsp6soqA7o","StatQuest with Josh Starmer","Inspect final errors","Run the frozen pipeline and baseline on the held-out test. Build a confusion matrix with the same three row and column labels."],
      ["9w4HJ0VUy2g","Data Masters Academy","Report precision and recall","Print per-class precision, recall and F1. Record how many genuine product inquiries went into the other categories."],
      ["8gLewErTU24","Data Masters Academy","Visualize a failure","Plot a labeled confusion matrix and annotate one mistake or ambiguous example. Explain why a small fictional dataset limits your results."],
      ["KfnhNlD8WZI","codebasics","Save the trained pipeline","Use joblib to save your own fitted pipeline. Reload only the file you created and confirm it produces identical predictions on three messages."],
      ["Fm-J5PHyAac","AI Evolutionary","Demo Inbox Sorter","Build a Streamlit form with a suggested category and a manual override. Package the training script, test results and a short demo. Never send a reply automatically."]
    ]
  },
  {
    topic:"Computer vision", title:"Render Check", tools:"OpenCV · NumPy · Streamlit", videoDay:46,
    goal:"Find potentially black, blurry or frozen frames in a render before a client sees it. Give the artist a timestamp and an image to review.",
    example:"Make a copy of a clip with a black frame, a blurred frame and a repeated sequence. Keep a clean copy for comparison.",
    practice:"Show the detected timestamps, a contact sheet and a CSV. Document a false alarm such as an intentional hold.",
    lessons:[
      ["oXlwWbU8l2o","freeCodeCamp.org","Plan a render quality check","Watch the image and video sections. Set up OpenCV and copy a short render you own into a test folder. List three issues you want to flag."],
      ["TGQcDaZ56ao","ProgrammingKnowledge","Check frame dimensions","Read a still from the render, print width and height and compare with your delivery settings. Report missing or unreadable images."],
      ["b9QIUwlFeSk","CodingLikeMad","Walk through a clip","Read frames in a loop. Track the frame number, fps and timestamp. Handle a missing file or unknown fps without dividing by zero."],
      ["tc8UhVhdq50","Sam Westby Tech","Create review thumbnails","Resize frames to a consistent preview width while preserving aspect ratio. Crop a small region and compare it with the full frame."],
      ["YY9f-6u2Q_c","CodingEntrepreneurs","Measure brightness","Convert a frame to grayscale and calculate mean brightness. Compare one lit frame and one deliberately dark frame."],
      ["F9TZb0XBow0","ProgrammingKnowledge","Check the tonal range","Plot histograms for a normal shot and a fade. Identify an example where an intentional dark scene might trigger a warning."],
      ["CdltAssTMs8","ProgrammingKnowledge","Flag black frames","Threshold each grayscale image and count dark pixels. Insert a test black frame into a copy and check that the report gives its position."],
      ["YiAI4JLAzcE","Image Processing, CV, ML, DL & AI Projects","Flag possible blur","Compare a sharp still with a blurred copy using variance of the Laplacian. Set a trial cutoff and check intentional depth of field by eye."],
      ["S-3T3hNO8_M","Real Time Signals","Spot frozen frames","Measure the difference between neighboring frames. Flag a run of near-identical images, then see what happens during a deliberate hold."],
      ["bPSfyK_DJAg","Tech With Tim","Annotate review frames","Draw a frame number, timestamp and reason on preview copies. Use clear text outside the area where you spotted the problem."],
      ["oH7UxqjP99s","Code Bear","Make a contact sheet","Combine labeled thumbnails into a grid. Save one sheet for flagged frames and show a clear message when no warnings appear."],
      ["phjICOhF8EM","OpenCV University","Export a review clip","Write a separate annotated video at the original frame rate. Reopen it, check its duration and label it as a silent preview."],
      ["aGy7U5ItLRk","Indently","Run checks from a terminal","Add arguments for clip path, thresholds and output folder. Write a CSV of warnings and test a filename containing spaces."],
      ["vwFR2bXXzTw","JCharisTech","Add a browser interface","Use Streamlit to load a short local test clip. Check the file type, show the preview and clean up temporary copies after processing."],
      ["TZ37Qe8QU8w","Data Science for Everyone","Demo Render Check","Display warning counts, a brightness chart and the contact sheet. Package a clean clip and a test clip with known defects. Show a false alarm in your demo."]
    ]
  },
  {
    topic:"Local AI", title:"Brief Buddy", tools:"Ollama · Pydantic · FastAPI", videoDay:61,
    goal:"Turn a client conversation into a structured animation brief. Ask for missing details and let the user review every field.",
    example:"Start with “I need a vertical 15-second ad.” Change it to 10 seconds. Leave the deadline unspecified.",
    practice:"Show the correction, missing deadline and recovery from a stopped model. Include endpoint tests and a short local setup guide.",
    lessons:[
      ["CpD3eBgXzwY","DataSpeaks","Design a client intake chat","Watch the local chatbot workflow. Write three fictional client messages and list what a studio needs to know before it can quote."],
      ["WlMT_FDLhg4","CodeWithRajRanjan","Run a model on Windows","Install Ollama and try a small local model that fits your PC. Record the model name and ask it to summarize one fictional brief."],
      ["JH4pJ-t-wKQ","Douglas Starnes","Call the local API","Use Python to send one request to your local Ollama server. Turn off streaming for the first test and extract just the reply."],
      ["X8BaCcrWQBg","Pretty Printed","Handle an offline model","Add a request timeout and catch connection errors. Stop the local server for one test and show a useful retry message."],
      ["I0DBxnTlaMw","Google Cloud Tech","Write a focused instruction","Ask the model to collect duration, format and deadline, one missing detail at a time. Give it a sample reply and tell it to leave unknowns blank."],
      ["XIdQ6gO3Anc","pixegami","Define the brief fields","Create a Pydantic schema with optional duration, format and deadline. Reject negative durations and allow missing values."],
      ["KCJwvMFLjgA","Tony Kipkemboi","Extract structured answers","Pass the schema to your local model. Validate its response and show an editable draft. Try a request with no deadline."],
      ["4sPnOqeUDmk","Streamlit","Draw the chat interface","Create a Streamlit chat input and separate message bubbles for the client and assistant. Start with a fixed sample response."],
      ["92jUAXBmZyU","Streamlit","Remember a conversation","Store messages in session state. Add a New brief button and confirm that a second session starts empty."],
      ["ZHZKPmzlBUY","Decoder","Connect chat to the model","Replace the sample reply with the local model. Send a correction from 15 seconds to 10 and check the draft updates."],
      ["-Lyk7ygQw2E","Matt Williams","Keep the context short","Keep confirmed fields and the latest few turns. Test a long conversation and verify the assistant still remembers the corrected duration."],
      ["lBKpZxTcwsI","Lianne and Justin","Expose a local endpoint","Create a FastAPI POST route for a message and current brief. Return a validated draft and the next question. Bind the service to localhost."],
      ["gop9Or2V_80","Ssali Jonathan","Test without a model","Use TestClient and a fake model response. Check a complete brief, an invalid duration and an unavailable model."],
      ["-ARI4Cz-awo","Corey Schafer","Measure response time","Log elapsed time and status for ten fictional requests. Exclude chat text from logs. Identify the slowest request and repeat it."],
      ["GWB9ApTPTv4","freeCodeCamp.org","Demo Brief Buddy","Review the Ollama app examples. Package a sample chat, a validated draft and a short demo of a correction. Show the person reviewing the brief before use."]
    ]
  },
  {
    topic:"Document AI", title:"Brief Reader", tools:"PyMuPDF · Chroma · Ollama", videoDay:76,
    goal:"Build a local PDF assistant that shows the page behind each answer and admits when a detail is missing.",
    example:"Use a two-page fictional brief. Put the deadline on page two and leave out the budget. Ask for both details.",
    practice:"Demo a supported answer and an unknown. Include a ten-question scorecard, architecture diagram, sample PDF and one-minute walkthrough.",
    lessons:[
      ["2TJxpyO3ei4","pixegami","Sketch a document assistant","Watch the local PDF walkthrough. Create a fictional two-page brief with a deadline on page two and no budget. Write five questions with expected sources."],
      ["T-D1OfcDW1M","IBM Technology","Trace an answer to its source","Draw the steps from PDF to text, search, model and answer. Mark where your program will attach the original filename and page number."],
      ["jlO48VXbXC4","PyMuPDF","Extract numbered pages","Use PyMuPDF to read each page separately. Store the filename, page number and text. Warn when a page has no readable text."],
      ["0dJDQTdFSDM","At A Glance!","Split text into passages","Split each page into smaller overlapping sections. Keep a unique ID and page number on every section. Inspect a deadline near a boundary."],
      ["2QLIAT8zwps","NLP with Duygu","Embed the passages","Reuse your local sentence model from Shot Finder. Encode each section and one question with the same model. Inspect the closest text."],
      ["4CcMNYp4hUk","CodeEase with Anu","Build a persistent index","Save vectors and page metadata locally in Chroma. Restart and run the search again. Reindex the same file without duplicating passages."],
      ["h3Pkjsvru-k","AI with Lena Hall","Combine keyword and meaning","Compare vector ranking with keyword search for an exact product code. Merge unique hits and check whether the correct page moves up."],
      ["ZFbaA9eM0uo","Sunny Savita","Rerank the best passages","Try a small local cross-encoder on your top five hits. Compare the first result and elapsed time before and after reranking."],
      ["2aA1XNMS0UA","The Packet to Prompt","Generate a grounded answer","Send retrieved text with numbered source labels to Ollama. Show matching page numbers from your index and reject invented citation IDs."],
      ["jZYWt4GS4p8","YantraCode","Make sources inspectable","Add a PDF picker and question box to Streamlit. Put each source excerpt under an expandable page label. Switch PDFs and clear old answers."],
      ["4Oam0MB61iw","StackOps AI","Test missing information","Ask for the absent budget, then ask a question unrelated to the brief. Require a clear “Not found in this brief” response when evidence is missing."],
      ["7_LTU0LA374","Logical Lenses","Score ten questions","Test five answerable and five unanswerable questions. Count correct source pages, supported answers and correct refusals. Save one failure for your case study."],
      ["QKmrDUJFRkM","Kevin Stratvert","Record the capstone demo","Record a minute showing the deadline, its source on page two and the missing budget. Use a fictional file and crop out personal details."],
      ["0F6JovxjrE8","Karina Data Scientist","Prepare the case study","Write the problem, architecture, local setup, test results and limitations. Include the sample PDF and link the demo. Test from a clean folder."],
      ["6S2AxfSf1Dg","Debug With Shubham","Curate your AI portfolio","Review all six builds. Prepare three featured project cards with screenshots, code, demos and one measured result each. Check every link and remove private data before sharing."]
    ]
  }
];
