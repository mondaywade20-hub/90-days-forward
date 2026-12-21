import {sermons} from './faith.js';
// Each project has a permanent key, a public creator video and five daily exercises.
// Keep keys stable so existing lesson tasks always open the right project.
export const tracks = {
  morning:{label:'Morning',title:'3D animation',icon:'sun',items:[
    [1,'Blender','Your first keyframes','Ryan King Art','CBJp82tlR3M',[
      'Set a start and end position for a cube. Play back its first move.',
      'Add a turn on frame 12. Scrub through the motion and change the angle.',
      'Move the last key earlier, then later. Save the faster and slower versions.',
      'Animate a second cube following the first with a four-frame delay.',
      'Make a three-second preview and note one place where the timing feels off.']],
    [3,'Blender','Control speed in the Graph Editor','Ryan King Art','sc64wS-gukU',[
      'Open the cube animation and find its location curves in the Graph Editor.',
      'Make one move linear and compare it with the original easing.',
      'Adjust a handle so the cube accelerates gently and stops quickly.',
      'Add a small overshoot before the cube settles. Check it at normal speed.',
      'Turn your best move into a clean sliding reveal for a fictional product.']],
    [19,'Blender','Build a product turntable','Ryan King Art','nV01x1bOqrg',[
      'Choose a simple product shape for sample one. Place its pivot at the center.',
      'Create a full rotation around the vertical axis.',
      'Choose a camera angle that clearly shows the outline and label.',
      'Match the start and end speeds. Remove any repeated frame at the seam.',
      'Export a short turntable preview and check the loop twice on your phone.']],
    [5,'Blender','Create a product animation','Derek Elliott','xmwZZQbA7uo',[
      'Sketch three views of a second product for a five-second reveal.',
      'Block the product entrance with the simplest shapes you can use.',
      'Time a rotation to show the most interesting detail.',
      'Add a final pose with room for a logo. Keep it readable for a full second.',
      'Render a low-resolution preview of sample two. Watch it without sound.']],
    [20,'Blender','Light both portfolio shots','Digitalist','ZYk3OOf-gBk',[
      'Place a large key light on sample one and render a still.',
      'Create a highlight that reveals the edge of the product.',
      'Light sample two so the product stands out from the background.',
      'Check both clips for flicker, distracting reflections and dark labels.',
      'Render both samples at final quality. Keep smaller versions for sharing.']],
    [2,'Maya','Timing and the timeline','Maya Learning Channel','BbeiG1YmmDc',[
      'Find the Maya timeline and set a scene to 24 frames per second. You can mirror these exercises in Blender.',
      'Animate a sphere from one position to another over 24 frames.',
      'Try the same move in 12 frames. Compare how heavy the sphere feels.',
      'Rebuild the entrance from one of your Blender samples using key poses.',
      'Review the two finished samples and save the best version of each.']],
    [4,'Maya','Animate a bouncing ball','3D Tutorials by Alan Balodi','pbQO2yay-YY',[
      'Block the first drop and mark the frame where the ball hits the ground.',
      'Add three bounces. Lower the peak after each impact.',
      'Shorten the time in the air on each successive bounce.',
      'Add horizontal movement and check that the path forms clear arcs.',
      'Compare a rubber ball and a heavy ball in one short preview.']],
    [21,'Maya','Refine timing and spacing','Maya Learning Channel','0lOZNFOIml0',[
      'Inspect the bounce curve and mark the peaks and contacts.',
      'Sharpen the change of direction at each impact.',
      'Soften the top of each arc. Compare two different amounts of hang time.',
      'Remove unwanted pauses and check the last small bounce frame by frame.',
      'Save a before-and-after clip and describe the difference in one sentence.']],
    [22,'Maya','Pose a believable action','Bossycat AI Studio','7CBcvu8HLEQ',[
      'Record a short reference of yourself reaching for an object.',
      'Block the starting pose and the moment the hand makes contact.',
      'Add an anticipation pose before the reach begins.',
      'Shift the hips to keep the character balanced over the feet.',
      'Preview the reach in silhouette and adjust unclear poses.']],
    [6,'Maya','Build a character walk cycle','Game Dev Academy','_8B7XYsJB6c',[
      'Use a practice rig to block the two opposite foot contacts.',
      'Add the passing pose and match the stride length.',
      'Set the high and low hip positions during each step.',
      'Counter the leg motion with the arms and shoulders.',
      'Loop the walk several times. Fix any foot sliding or pops.']],
    [23,'Maya','Show weight in a lift','zinteractive','0K39ts-AyoA',[
      'Sketch the poses for lifting an imaginary heavy box.',
      'Block the crouch and hand contact before the box moves.',
      'Let the body start the lift slightly before the box leaves the floor.',
      'Add a settling pose and a small recovery motion.',
      'Compare the heavy lift with a lighter version and save the stronger take.']],
    [24,'Maya','Prepare a client preview','Escape Studios','1t1ke0qk5Cc',[
      'Choose your clearest movement study for a review clip.',
      'Set the preview range and hide controls that obscure the action.',
      'Export a playblast and inspect the pacing at full speed.',
      'Make one revision based on feedback or your own review notes.',
      'Export a clearly named second version and keep the original for comparison.']],
    [25,'Maya','Direct a moving camera','Creative Tap','4FBajZ0qbAI',[
      'Plan a product shot with a clear starting frame and ending frame.',
      'Key a short camera push toward a product detail.',
      'Adjust framing to keep the important feature visible throughout.',
      'Smooth the start and stop of the move.',
      'Export a preview in portrait framing for a social media pitch.']],
    [26,'Blender','Design a seamless loop','Ducky 3D','9Fvw8HlWHpo',[
      'Choose one moving shape for a repeating five-second animation.',
      'Block the loop and align its end state with the first frame.',
      'Offset a second shape so the pattern feels continuous.',
      'Test the seam at half speed. Remove accidental duplicate frames.',
      'Export a loop that could run behind a product or a short headline.']],
    [27,'Blender','Animate a logo reveal','CG Cookie','qMmxtQxdjlM',[
      'Draw a simple original mark for a fictional brand.',
      'Separate it into shapes that can animate independently.',
      'Stagger the shapes so the eye follows a clear order.',
      'Settle into a clean final frame and hold the mark long enough to read.',
      'Attach the reveal to your portfolio product clip as an end card.']],
    [28,'Blender','Improve the camera work','CG Boost','COwENnPwWJ8',[
      'Review the first product clip and identify a detail worth a close-up.',
      'Block a new camera move that reveals the detail.',
      'Compare two focal lengths with the product at the same apparent size.',
      'Adjust the camera curve to lead the viewer into the final pose.',
      'Render a second cut with the new angle for a repeat-work pitch.']],
    [29,'Blender','Polish a walk for your reel','Pierrick Picaut','SLh3hUIxv1s',[
      'Choose a walk reference with a specific mood.',
      'Block the contact poses and lean the torso to suggest that mood.',
      'Add passing poses and vary the stride timing.',
      'Check the arms, head and hips for natural follow-through.',
      'Export your strongest character clip and compare it to the earlier cycle.']],
    [30,'Blender','Edit a short animation reel','Code, Tech, and Tutorials','OtoM5b7i5z0',[
      'Import your strongest original clips into the video sequencer.',
      'Lead with your best five seconds. Remove slow introductions.',
      'Cut the reel to 20–30 seconds and make each shot easy to understand.',
      'Add your role and contact details. Check the type on a phone screen.',
      'Export the finished reel and save a short version for client pitches.']]
  ]},
  evening:{label:'Evening',title:'AI engineering',icon:'moon',items:[
    [31,'Python','Functions and variables','CS50','JP7ITIXGpHk',[
      'Run a Python program that prints the title of your first animation.',
      'Ask for a project name and duration with input(). Print a short project summary.',
      'Convert seconds to frames using a frame rate of 24.',
      'Write a function that accepts seconds and frame rate as arguments.',
      'Try three durations and compare the result with your animation timeline.']],
    [32,'Python','Make decisions in code','CS50','_b6NgY_pMdw',[
      'Write a condition that rejects a negative clip length.',
      'Classify an animation as short or long using its duration.',
      'Add an option for square, portrait or landscape delivery.',
      'Use two conditions to flag a brief that lacks a deadline or budget.',
      'Run five fictional briefs through your checks and note what failed.']],
    [33,'Python','Process a batch of briefs','CS50','-7xg8pGcP6w',[
      'Create a list of fictional animation requests and loop through them.',
      'Store the title, duration and format of a request in a dictionary.',
      'Calculate the total frames for a list of projects.',
      'Filter the requests to show only ones that need clarification.',
      'Write a function that summarizes ten briefs without repeating code.']],
    [34,'Python','Save and reload project data','CS50','KD-Yoel6EVQ',[
      'Write a project summary to a local text file.',
      'Create a small CSV of invented client requests.',
      'Read each row by column name and check the types.',
      'Write incomplete requests to a second CSV for review.',
      'Close and restart the program. Confirm it reproduces the same report.']],
    [35,'Testing','Test your Python functions','CS50','tIrcxwLqzjQ',[
      'Separate the frame calculator from the input prompts.',
      'Write an assertion for a five-second clip at 24 fps.',
      'Add tests for zero duration, a missing field and an invalid format.',
      'Run your tests with pytest and fix one failure.',
      'Refactor a repeated calculation and rerun the test suite.']],
    [36,'Git','Version your first project','freeCodeCamp.org','RGOj5yH7evk',[
      'Create a local Git repository for your Python tool.',
      'Ignore private files, secrets and your virtual environment.',
      'Review the staged changes and commit the working version.',
      'Add a small feature on a branch, test it and merge it locally.',
      'Write a README with setup instructions, fake sample inputs and expected output.']],
    [37,'pandas','Clean a dataset','freeCodeCamp.org','gtjxAH8uaP0',[
      'Load your fictional briefs into a pandas DataFrame and inspect the columns.',
      'Standardize capitalization and remove duplicate rows.',
      'Find missing durations and mark them for review instead of guessing values.',
      'Count requests by format and compare typical durations.',
      'Export a clean dataset and document each transformation.']],
    [38,'Machine learning','Train a first model','freeCodeCamp.org','hDKCxebp88A',[
      'Watch the introductory regression material. Choose a numeric value to predict.',
      'Load a small practice dataset and identify the features and target.',
      'Set aside test rows. Calculate a baseline from the training rows.',
      'Fit a simple regression model and make predictions on the test rows.',
      'Compare absolute errors with the baseline and describe one limitation.']],
    [39,'Evaluation','Test on unseen examples','Adrian Dolinay','AQi71s-sRhE',[
      'Draw the difference between training data and test data.',
      'Create a repeatable training and validation split using a random seed.',
      'Check for duplicated examples across splits.',
      'Compare two model settings on validation data without touching the final test set.',
      'Record your final test score and show one prediction the model got wrong.']],
    [40,'Text classification','Sort client requests','Keith Galli','M9Itm95JzL0',[
      'Label invented requests as product animation, character animation or other.',
      'Hold out several examples and turn training text into numeric features.',
      'Fit a simple classifier and use it to label the held-out requests.',
      'Review mistakes involving short or ambiguous requests.',
      'Create a manual review option and explain why your sample is too small for real decisions.']],
    [41,'Language models','Understand tokens and attention','CS50','QAZc9xsQNjQ',[
      'Watch the language-model overview and split a sample brief into words.',
      'Compare two sentences with the same words in a different order.',
      'Explain embeddings using two related animation terms.',
      'Follow the attention example and mark which words clarify an ambiguous phrase.',
      'Write a plain-language description of what a language model can get wrong.']],
    [42,'Semantic search','Search a portfolio by meaning','AI with Noor','QyQwb7ev_x4',[
      'Write ten descriptions of your samples or fictional animation shots.',
      'Encode the descriptions with a small local sentence transformer.',
      'Compare a search phrase with the saved vectors and return the top three.',
      'Try five paraphrased searches and record whether the right shot appears.',
      'Build a command-line demo that shows each match and its description.']],
    [43,'Local AI','Run a local language model','Tech With Tim','UtSSMs6ObqY',[
      'Check available memory and choose a small local model. If needed, work with saved example responses.',
      'Ask the model to summarize a fictional animation brief.',
      'Request a structured response with duration, format and missing details.',
      'Compare the response against the original and flag invented requirements.',
      'Save three test prompts and expected answers for your final project.']],
    [44,'FastAPI','Build a Python service','freeCodeCamp.org','tLKKmouUams',[
      'Run a local FastAPI app with a simple status route.',
      'Define the fields required for an animation brief.',
      'Add a route that accepts a brief and returns missing fields.',
      'Test valid and incomplete inputs in the local API documentation.',
      'Write a short example request and expected response for another developer.']],
    [45,'AI integration','Connect an API to a local model','Tech With Tim','cy6EAp4iNN4',[
      'Define a response format for a brief summary and proposed follow-up questions.',
      'Connect your API to a local model or a mock function that returns sample text.',
      'Validate the model output and handle a missing field.',
      'Add a timeout and test what happens when the model is unavailable.',
      'Demonstrate one valid request and one safe failure. Keep all data fictional.']],
    [46,'Retrieval','Build a portfolio assistant','Tech With Tim','E4l91XKQSgw',[
      'Choose five approved portfolio descriptions as your reference collection.',
      'Retrieve the closest descriptions for one customer question.',
      'Pass only those descriptions into the model with the question.',
      'Ask for a source title with each recommendation and verify it exists.',
      'Make the assistant say it has no match when the collection lacks an example.']],
    [47,'AI evaluation','Check answers against sources','Evidently AI','jckp5R09Afg',[
      'Write ten questions and record the correct references before running the assistant.',
      'Score how often the expected reference appears in the first three matches.',
      'Check each answer for claims missing from the retrieved text.',
      'Improve one weak instruction and rerun the exact same test questions.',
      'Save a small results table and note what still requires human judgment.']],
    [48,'Streamlit','Deliver an AI software demo','Streamlit','d7fnzDQ5qM8',[
      'Create a local Streamlit screen with a project brief text box.',
      'Connect the form to the assistant and show the proposed matches.',
      'Display the source and add a clear empty state for unknown requests.',
      'Test the demo from a fresh start and record a one-minute walkthrough.',
      'Package setup instructions, the test report and a demo with fictional data for your portfolio.']]
  ]},
  earn:{label:'Earn',title:'Client work',icon:'wallet',items:[
    [49,'Motion design','Choose a market for your work','School of Motion','5brpZYU-OzY',[
      'Choose one type of customer, such as a local shop selling bottled products.',
      'List three places the customer could use a short animation.',
      'Look at five public examples of product posts and note what could be clearer.',
      'Choose one specific result your animation can demonstrate.',
      'Write an offer in one sentence with a deliverable and turnaround time.']],
    [50,'AI software','Find a problem worth solving','Y Combinator','z1iF1c8w5Lg',[
      'Choose a repeated task such as sorting inquiries or reviewing project briefs.',
      'Draft three questions about how someone handled this task last time.',
      'Ask a willing business owner or peer about their current process.',
      'Write down the biggest delay in their own words and confirm your understanding.',
      'Choose one small improvement and a way to measure its effect.']],
    [51,'Freelancing','Plan a small paid service','Digitalist','f3O_YmGbfok',[
      'Write the scope for one short product loop.',
      'List the photos, colors and approvals you would need from a client.',
      'Estimate hours for setup, animation, rendering and one revision.',
      'Draft a delivery checklist and list what falls outside the scope.',
      'Turn the checklist into a short proposal you could reuse.']],
    [13,'3D animation','Find five potential clients','Arthur Whitehead','S5emktVEiMM',[
      'Find five businesses whose products suit your samples.',
      'Identify one relevant public business contact channel for each.',
      'Choose which of your two clips best fits each product.',
      'Add the five real prospects as leads in Money without recording income.',
      'Write a different opening line for each prospect based on their product.']],
    [14,'3D pricing','Quote a project in UGX','Arthur Whitehead','aBhPczwea5Q',[
      'Estimate the time needed for a finished five-second animation.',
      'List the actual costs you would incur. Leave unknown costs clearly labelled.',
      'Choose a fee in UGX and write down the assumptions behind it.',
      'Draft a quote with file formats, deadlines and a revision limit.',
      'Check that the quote describes what the customer receives and when.']],
    [52,'First clients','Pitch the two Blender samples','Y Combinator','hyYCn_kAngI',[
      'Contact the first prospect with one relevant sample and a short question.',
      'Contact the second prospect with a specific idea for their product.',
      'Contact prospects three and four individually. Avoid generic bulk messages.',
      'Contact the fifth prospect and record any replies.',
      'Review the five contacts in Money and schedule appropriate follow-ups.']],
    [53,'Follow-ups','Have a useful client conversation','The Futur','L3MvE4eKnPo',[
      'Review the replies and choose who needs a follow-up.',
      'Write a concise follow-up offering one relevant idea.',
      'Follow up with interested leads and respect any request to stop.',
      'Ask about the intended audience, deadline and decision maker.',
      'Summarize what you heard and confirm the next step with each active lead.']],
    [54,'Creative pricing','Explain your fee clearly','The Futur','RKXZ7t_RiOE',[
      'Describe the difference between a basic loop and a full product reveal.',
      'Prepare two options with separate scopes and prices in UGX.',
      'Write a plain-language explanation of what changes the fee.',
      'Rehearse answering a budget objection by adjusting the scope.',
      'Share a quote with a qualified lead if ready. Record it as expected only.']],
    [55,'AI automation','Define a small automation pilot','Liam Ottley','5TxSqvPbnWw',[
      'Map a manual workflow from incoming request to approved reply.',
      'Choose a single step for software assistance and keep final review human.',
      'Create three fictional input and output examples.',
      'Measure how long the current manual task takes in a practice run.',
      'Write a one-page pilot offer with a test period and a clear success measure.']],
    [56,'Animation delivery','Keep revisions manageable','The Futur','xoOo1bjYsKs',[
      'Choose an actual brief or create a clearly labelled practice brief.',
      'Define checkpoints for storyboard, rough motion and final output.',
      'Ask for feedback on a low-resolution preview.',
      'Group feedback into included changes and new requests.',
      'Prepare a final handoff checklist with a sign-off step.']],
    [57,'AI software','Demonstrate a working tool','Viktor from Sales','64Rd3wX5IDM',[
      'Pick one problem your Python tool can solve reliably.',
      'Write a short demo script showing the manual process first.',
      'Show your tool on the same example and compare the result.',
      'Demonstrate a failure case and how a person corrects it.',
      'Record a short demo and ask a peer what they would need before using it.']],
    [58,'Freelancing','Close and deliver a first project','School of Motion','iDkzYJAzKDM',[
      'Choose the lead most likely to benefit from a small paid animation.',
      'Propose a limited scope with a clear deadline and fee.',
      'Confirm what has actually been agreed and record the lead stage.',
      'If approved, deliver the agreed preview. Otherwise refine the proposal.',
      'Review your target against real receipts. Leave unpaid quotes out of received income.']],
    [18,'AI services','Pitch your first AI pilot','Nate Herk | AI Automation','9dA1VB8V8oo',[
      'Identify one business with a repetitive task your tool could help with.',
      'Ask what happens when a request is missed or incomplete.',
      'Match your demo to one confirmed problem and explain its limits.',
      'Draft an invitation to try a small pilot using fictional examples.',
      'Send the pitch if relevant and record the next step in Money.']],
    [59,'Software pricing','Price setup and ongoing support','Y Combinator','jwXlo9gy_k4',[
      'List what happens once during setup and what repeats each month.',
      'Estimate the time needed to test, maintain and explain the tool.',
      'Draft separate setup and support fees in UGX.',
      'Describe who covers any third-party costs and avoid promising free unlimited usage.',
      'Ask a potential customer which option fits their workflow and why.']],
    [17,'AI delivery','Plan a reliable automation handoff','Liam Ottley','XJYbZLPDUhE',[
      'List the inputs the pilot needs and the information it should never collect.',
      'Define a human approval step and a fallback if the model fails.',
      'Create a checklist for testing accuracy with sample data.',
      'Write a handoff note covering common mistakes and support hours.',
      'Decide what evidence would justify extending the pilot.']],
    [60,'3D portfolio','Present work that attracts clients','Animation Mentor','BJn_Jv-XgZg',[
      'Choose the strongest opening shot for your portfolio.',
      'Describe the brief, your role and the result for each sample.',
      'Show a preview to a viewer and ask what service they think you offer.',
      'Remove weak or repetitive clips and clarify the contact details.',
      'Send a relevant sample to a warm lead with a specific new idea.']],
    [61,'AI + 3D','Combine software and animation','Y Combinator','gSNFJbgoaHI',[
      'Pair an animation service with one useful AI-assisted step, such as brief checking.',
      'Draw the workflow and identify what remains your creative responsibility.',
      'Record a demonstration using a fictional product and an invented brief.',
      'List the differences between a single clip and a recurring content package.',
      'Pitch a second deliverable to a satisfied client or a tailored trial to a warm lead.']],
    [62,'Repeat work','Review and improve your offer','The Futur','D8BN2YSyYkg',[
      'Compare the time spent on each service with the replies and receipts it generated.',
      'Ask an actual client for feedback or ask a peer for a portfolio review.',
      'Write a repeat-work offer with a clear number of clips or support hours.',
      'Follow up on the most promising pitch and schedule a next step.',
      'Review the 90 days. Choose one service to keep, one to improve and one action for next week.']]
  ]},
  life:{label:'Life',title:'Success & money',icon:'target',items:[
    [63,'Success','Define what success means to you','Richard St. John · TED','Y6bbMQXQ180',[
      'Write what a successful ordinary weekday would look like for you in three months.',
      'Choose one sign of progress you can count, such as finished projects or hours spent practicing.',
      'Name one person whose work you admire. Identify a habit of theirs you can try.',
      'Choose a result that matters outside work, such as an evening with family.',
      'Write one sentence about what you are building and why it matters to you.']],
    [64,'Time','Protect time for important work','Laura Vanderkam · TED','n3kNlFMXslo',[
      'List your fixed commitments for the next seven days.',
      'Choose a morning window for animation and an evening window for coding.',
      'Record when you actually started each session today.',
      'Find a short backup time for days that do not go as planned.',
      'Put next week’s two most important practice sessions on your calendar.']],
    [65,'Focus','Start the task you keep delaying','Tim Urban · TED','arj7oStGLkU',[
      'Name one unfinished project and the specific step you are avoiding.',
      'Shrink that step until you can start it in five minutes.',
      'Set a short timer and do the step before opening social media.',
      'Set a date for showing someone a rough version.',
      'Save a draft and write the first action for your next session.']],
    [66,'Habits','Make a good habit easier to repeat','James Clear · APB Speakers','U_nzqnXWvSo',[
      'Pick an existing routine that can remind you to practice.',
      'Leave your project file ready to open tomorrow.',
      'Remove one distraction from your practice space for a session.',
      'Define a minimum practice session for a busy day.',
      'Review which change helped you start most often. Keep that one.']],
    [67,'Skills','Practice with a clear purpose','Eduardo Briceño · TED','YKACzIrog24',[
      'Choose one skill that makes your work more useful to someone else.',
      'Record your current attempt as a baseline.',
      'Isolate one weak spot and practice it three ways.',
      'Ask for feedback on that specific detail.',
      'Compare a new attempt with your baseline and name one visible improvement.']],
    [68,'Persistence','Recover after a difficult week','Angela Lee Duckworth · TED','H14bBuluwB8',[
      'Write down one setback from this month without judging yourself.',
      'Identify what was within your control and what was outside it.',
      'Try a different way to work around one obstacle.',
      'Describe the smallest action that would get you moving again after a missed day.',
      'Review your first month. Decide which goal deserves another month of effort.']],
    [69,'Business ideas','Spot a problem you could solve','CrashCourse','iywvlUk2Wfg',[
      'List three everyday problems you have seen at work or in your community.',
      'Choose one problem and describe who experiences it most often.',
      'Ask someone how they deal with it today and listen for the hardest part.',
      'Sketch a simple service that could help using skills you already have.',
      'Write one question that tests demand before spending money on the idea.']],
    [70,'Income','Explore ways to earn from one skill','CrashCourse','Vhz9fGYkYLg',[
      'Pick a skill you could demonstrate with a short sample.',
      'Describe one job someone could pay you to do once.',
      'Imagine how the same customer might use your service every month.',
      'Compare what you would deliver, how often and to whom for both options.',
      'Choose one offer to test. Write what a first paying customer would receive.']],
    [71,'Relationships','Build genuine professional connections','TED · The Way We Work','EtZQT3avFaY',[
      'List three people or groups you might learn from.',
      'Find a specific piece of work you appreciate and explain why.',
      'Offer one useful observation or resource without asking for a job.',
      'Prepare a short introduction that explains what you do in plain language.',
      'Choose one contact to stay in touch with and note a natural reason to reconnect.']],
    [72,'Communication','Explain what you can do clearly','Julian Treasure · TED','eIho2S0ZahI',[
      'Record yourself explaining your service in 30 seconds.',
      'Listen for words that someone outside your field might find confusing.',
      'Replace a technical phrase with a concrete example of the result.',
      'Practice pausing after your key point and invite a question.',
      'Ask a listener to repeat what they think you offer. Revise anything unclear.']],
    [73,'Pricing','Show the value of your work','Casey Brown · TED','PaxNc5-qn6s',[
      'Describe a task you can make easier, faster or clearer for someone.',
      'Find a sample that demonstrates that benefit without making an unsupported claim.',
      'Write a short description of the work included in your fee.',
      'Practice stating a price in UGX and giving the other person time to reply.',
      'Draft an answer to someone asking why the work costs that much.']],
    [74,'Resilience','Learn from a rejected offer','Jia Jiang · TED','-vZXgApsPCQ',[
      'Write down one reasonable request you hesitate to make.',
      'Ask a willing peer for a short review of your portfolio.',
      'Practice responding to a refusal politely and respecting the answer.',
      'Separate actual feedback from guesses about why someone said no.',
      'Choose one improvement to test in your next conversation.']],
    [75,'Negotiation','Ask for better terms','Alex Carter · TED','bB33OBc-U6A',[
      'Write the terms that matter most to you in a job or freelance project.',
      'Prepare an open question about what the other person needs.',
      'Describe a smaller deliverable you could offer for a smaller budget.',
      'Role-play a conversation about pay, scope and timing.',
      'Write a summary of the terms both sides would need to confirm.']],
    [76,'Costs','Know what it costs to do the work','CrashCourse','iXbz1lMNd7I',[
      'List costs of doing one job, including mobile data, transport or rendering.',
      'Separate ongoing expenses from costs that happen only with this order.',
      'Track the hours you spend on a sample, including revisions.',
      'Identify one optional expense and a way to test the work without buying it.',
      'Create a private cost checklist to review before your next quote.']],
    [77,'Profit','Compare income with what you keep','CrashCourse','UWImfFax8Ew',[
      'Choose a real job or a practice example on paper. Keep hypothetical numbers out of Money.',
      'Write down the price, actual receipts and any amount still outstanding separately.',
      'Subtract estimated job costs from the price to estimate the project profit before tax.',
      'Compare that estimate with the hours required to finish the work.',
      'Identify one change in scope or process that could leave you more for your time.']],
    [78,'Saving','Plan for irregular income','TED · Your Money and Your Mind','j-Mys_05D78',[
      'Name one concrete expense you would like to prepare for.',
      'Write down when it is due and what you know about the cost in UGX.',
      'Review the essential costs that must be covered before setting money aside.',
      'Choose a realistic amount to save if your next payment allows it.',
      'Decide when you will check the plan again, even if payment arrives late.']],
    [79,'Wellbeing','Make room for a good life','Robert Waldinger · TED','8KkKuTCFvzI',[
      'Identify one relationship that matters to you outside your work.',
      'Make time for a conversation without looking at your phone.',
      'Notice which part of your work schedule leaves you short of energy.',
      'Choose a stopping time for one evening and plan a way to rest.',
      'Write down one part of your life you want to protect as your income grows.']],
    [80,'Next steps','Build on your first 90 days','Richard St. John · TED','CgNx9Bgac1I',[
      'Return to your Day 1 description of success. What has changed?',
      'List the work you actually finished, including a skill you can now demonstrate.',
      'Compare paid receipts with your goal and note what led to real opportunities.',
      'Choose one habit to keep, one experiment to stop and one service to develop.',
      'Write a 30-day goal and schedule the first action for your next challenge.']]
  ]},
  faith:{label:'Faith',title:'Daily sermon',icon:'book',items:sermons.map(([video,author,title,prompt],i)=>
    [90001+i,'Faith & wealth',title,author,video,[prompt]])}
};

// Optional demonstrations use the same practice days and never add a second task.
export const animationTopics=[
  {name:'Product animation',day:16,projects:[3,4,5,13,14,15,16],extras:[
    ['Maya product animation','Pixench','ByqUvIzrJmU'],
    ['Create a CGI product ad in Maya','CGVISION','FzV6VfwRiZI']
  ]},
  {name:'Character animation',day:46,projects:[9,10,11,12,17],extras:[
    ['Character animation basics','Alex on Story','VdPTjy41_cY'],
    ['Animate lip sync in Blender','MK Graphics','h0ZVv2_aIEM']
  ]}
];

const taskKey=n=>'90da0000-0000-4000-8000-'+String(n).padStart(12,'0');
export const builds=[
  [1,'Calculator','Build a Python calculator','Bro Code','yUrYouDQZL8','Python',
    'Read two numbers and an operator. Print the result and handle division by zero.',
    'Turn the calculator into a frame counter. A 5-second animation at 24 fps should give 120 frames.'],
  [16,'Quiz game','Make a quiz that keeps score','Tech With Tim','DLn3jOsNRVE','Python',
    'Follow the quiz game in this collection of five projects. Ask questions, check answers and show the score.',
    'Write five questions on Blender shortcuts. Check that four correct answers give 80%.'],
  [31,'Text classification','Train an SMS spam filter','Python Simplified','VDg8fCW8LdM','Python · Machine learning',
    'Use labeled example texts to train a spam filter. Test it on messages that were left out of training.',
    'Try three fictional client inquiries and three promotions. Write down which ones the filter gets wrong.'],
  [46,'Computer vision','Recognize objects on camera','Murtaza’s Workshop','M0EA4u1x4fs','Python · OpenCV · CVZone',
    'Train an image classifier on two objects and display a predicted label in the camera preview.',
    'Compare a cup and a bottle against two backgrounds. Test ten views and count correct labels.'],
  [61,'Local chatbot','Build a chatbot on your PC','DataSpeaks','CpD3eBgXzwY','Ollama · Streamlit',
    'Run a local model and give it a chat window. Ask a follow-up question to check whether it remembers the conversation.',
    'Make a project assistant that asks for clip length, format and deadline when a client requests a product animation.'],
  [76,'PDF assistant','Ask questions about a PDF','pixegami','2TJxpyO3ei4','Python · Ollama · RAG',
    'Split a PDF into searchable sections. Retrieve the closest sections and use them to answer a question.',
    'Use a fictional 3D brief. Check the deadline against the original PDF and see whether the assistant invents a missing budget.']
].map(([day,topic,title,author,video,tools,goal,practice])=>({
  day,topic,title,author,tools,goal,practice,track:'evening',id:taskKey(95000+day),url:'https://www.youtube.com/watch?v='+video
}));
export const library=Object.entries(tracks).flatMap(([track,group])=>
  group.items.flatMap(([key,topic,title,author,video,steps],index)=>
    steps.map((practice,step)=>({
      id:taskKey(step===0?key:key*100+step),track,topic,title,author,practice,step,
      day:track==='faith'?index+1:index*5+step+1,project:index+1,url:'https://www.youtube.com/watch?v='+video
    }))
  )
);

export function addLesson(plan,item,date) {
  if(plan.tasks.some(t=>t.id===item.id)) return;
  const text=item.tools?'Evening project · '+item.title+' — '+item.practice:
    tracks[item.track].label+' · '+item.topic+' — Day '+item.day+' · '+item.practice;
  plan.tasks.push({id:item.id,text,date,done:'',weekly:false,goal:null});
}
