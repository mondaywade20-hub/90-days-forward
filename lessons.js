import {sermons} from './faith.js';
// Each project has a permanent key, a public creator video and five daily exercises.
// Keep keys stable so existing lesson tasks always open the right project.
export const tracks = {
  morning:{label:'Morning',title:'Advanced Blender',icon:'sun',items:[
    [1,'Blender','Direct a product commercial','The Blenderender','z4PKYW6DnKw',[
      'Plan a six-second watch ad at 24 fps. Block a close-up, a moving detail and a final wide shot using simple shapes.',
      'Separate camera travel from aim using two empties. Check that the dial stays readable through the move.',
      'Shape the speed curves so the camera settles as the product turns. Remove any dead frames between shots.',
      'Create contrasting metal and glass materials. Move a large reflection across the case without hiding the dial.',
      'Cut the three shots to a scratch soundtrack. Export a low-resolution preview and mark any awkward transitions.']],
    [3,'Blender','Animate a watch with moving reflections','Motion Nations','qz4c7lLsRKE',[
      'Use your own watch model or a simple case, dial and hands. Set the hand pivots at the center of the dial.',
      'Animate the hands and case on separate controls. Keep the second hand moving consistently across cuts.',
      'Light the bevels with strip-shaped area lights. Test how far the reflections travel as the case rotates.',
      'Pull focus from the bezel to the dial. Check the engraved details at your final output size.',
      'Render the strongest two seconds and replace the corresponding placeholder in your first ad.']],
    [19,'Blender','Choreograph an exploded product view','Snowfall3D','uuQa9iGHju4',[
      'Separate the glass, hands, dial and case. Save their assembled transforms before moving any parts.',
      'Space the layers along a shared axis. Check that the camera can see the gaps without losing the watch silhouette.',
      'Stagger the release of each layer by a few frames and offset the rotation from the translation.',
      'Animate the return to the saved transforms. Check the closing motion frame by frame for intersections.',
      'Insert the assembly shot into your watch commercial. Hold on the finished watch long enough to read the dial.']],
    [5,'Blender','Cut a cinematic beverage ad','JOVAUGHN','W7NL38KPrPE',[
      'Design a fictional drink label for sample two. Sketch a macro opening, a fast rotation and a final product shot.',
      'Wrap the label around a can and place the seam out of view. Check the artwork at close range.',
      'Animate the can rotating into frame. Cut to the second camera while the motion is fastest.',
      'Match the direction of the highlights across the cut. Reserve a few frames for a splash behind the can.',
      'Export a draft in portrait format. Check the product name and motion on your phone.']],
    [20,'Blender','Light both portfolio shots','Digitalist','ZYk3OOf-gBk',[
      'Place a large key light on sample one and render a still.',
      'Create a highlight that reveals the edge of the product.',
      'Light sample two so the product stands out from the background.',
      'Check both clips for flicker, distracting reflections and dark labels.',
      'Render both samples at final quality. Keep smaller versions for sharing.']],
    [2,'Blender','Simulate a splash around the can','Malin.mp4','gcDzDJRkCxk',[
      'Work in a copy of your beverage scene. Set up a small liquid domain, a flow object and a collision proxy for the can.',
      'Bake a short low-resolution test. Inspect the splash silhouette from the final camera before increasing detail.',
      'Time the impact to the rotation of the can. Keep the center of the label clear as the liquid rises.',
      'Generate the liquid mesh. Test the highlights and transparency against your background on three key frames.',
      'Render the splash cut and export both finished commercials. Keep lightweight versions for sending to potential clients.']],
    [4,'Blender','Retarget a Mixamo clip to a custom rig','Learn to become an Animator','hHWQlDTn4zc',[
      'Import a Mixamo motion as FBX and bring in your target character. Save a copy with both armatures visible.',
      'Compare scale, forward axis and rest poses. Align the shoulders and hands before transferring motion.',
      'Map the hips, spine, head and limbs from source to target. Verify left and right using an asymmetric pose.',
      'Retarget a short range. Check the pelvis height, elbow direction and wrists against the original motion.',
      'Bake the result to a new action and preview it without the source rig driving it. Save a side-by-side comparison.']],
    [21,'Blender','Transfer motion to Rigify with Rokoko','MK Graphics','_qHfUAniTM0',[
      'Prepare a Rigify character and a Mixamo walk. Check which controls drive the arms and legs on your rig.',
      'In the Rokoko retargeting panel, choose the Mixamo source and Rigify target. Review the proposed bone mapping.',
      'Transfer the walk and compare the stride length with the source. Correct mismatches before polishing.',
      'Mark heel strikes and toe lifts. Correct the foot positions during planted frames and check the knees for pops.',
      'Save the cleaned action under a new name. Play it on a floor grid and compare the feet with the first pass.']],
    [22,'Blender','Blend Mixamo actions in the NLA Editor','MK Graphics','ywhRUWOq_Aw',[
      'Prepare idle, walk and stop actions on the same character. Keep an untouched copy of each action.',
      'Place the actions as strips in the NLA Editor. Trim them at compatible poses and mark the planted foot.',
      'Blend the idle into the first step. Adjust strip influence so the hips move before the foot lifts.',
      'Check root travel across the stop. Remove any backward jump and keep the supporting foot still.',
      'Export an eight-second preview. Watch the shoulder line and feet through both transitions at half speed.']],
    [6,'Blender','Block a character acting shot','Blender Studio','zhktftWbumE',[
      'Record two takes of an original line where confidence turns into doubt. Pick the take with the clearest change of thought.',
      'Frame a rigged character in a medium close-up. Mark the pause, the change of thought and the final response.',
      'Use stepped keys to block the main poses. Make each pose readable with the face controls hidden.',
      'Have the eyes find the new target before the head follows. Delay the shoulders and test the timing without sound.',
      'Add a moving hold to the last pose. Play the shot muted and ask someone to describe the change in emotion.']],
    [23,'Blender','Act with the eyes and sync dialogue','Alex on Story','Q-3mhNQz5Q0',[
      'Use the recorded line from your acting shot. Mark the strongest vowel sounds and the closed-mouth consonants.',
      'Block the jaw and lip shapes around those accents. Let neighboring sounds share shapes where the speech is fast.',
      'Animate a change of gaze and place a blink at a change of thought. Compare a take with no blink.',
      'Offset the brows and mouth corners slightly to test an asymmetric expression. Keep the emotion readable in close-up.',
      'Preview the shot with sound at normal speed. Fix drifting mouth closures and remove distracting eye movements.']],
    [24,'Blender','Stage a full-body performance','Alex on Story','qTe80olHYSg',[
      'Film a reference for stepping back in surprise and recovering balance. Identify which foot carries the weight.',
      'Block the anticipation, recoil and recovery. Place the hips over the supporting foot before changing support.',
      'Track the head and hand arcs. Add a delayed arm reaction that helps the character regain balance.',
      'Convert the blocking to smooth curves. Protect the foot contacts and remove any knee snaps.',
      'Cut between your close-up and full-body shot on the reaction. Export a short acting scene for your reel.']],
    [25,'Blender','Unveil a product with cloth simulation','MediaWay','HCiGDcSzrG8',[
      'Build a simplified collision mesh for your product. Drape a subdivided cloth over it in a separate test scene.',
      'Pin one edge to a moving control and key a pull that clears the frame without crossing the camera.',
      'Test collision distance and cloth quality on a short cache. Check thin edges for clipping.',
      'Time the camera move to reveal the product as the cloth lifts. Bake the final motion once the timing works.',
      'Render a short alternate opening for one of your ads and compare it with the original cut.']],
    [26,'Blender','Design a seamless loop','Ducky 3D','9Fvw8HlWHpo',[
      'Choose one moving shape for a repeating five-second animation.',
      'Block the loop and align its end state with the first frame.',
      'Offset a second shape so the pattern feels continuous.',
      'Test the seam at half speed. Remove accidental duplicate frames.',
      'Export a loop that could run behind a product or a short headline.']],
    [27,'Blender','Build a Geometry Nodes logo reveal','Sina Sinaie','X1c31MQ3fWU',[
      'Create an original logo mesh and place it in a clean end frame for your product commercial.',
      'Use a distance field to control which parts of the logo appear. Animate the position of the reveal control.',
      'Break up the edge with noise. Compare large and small patterns while keeping the final letters legible.',
      'Expose timing and scale as node group inputs. Test the effect on a second shape.',
      'Render the reveal and attach it to the product ad. Hold the finished mark for a full second.']],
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
  {name:'Product animation',day:1,projects:[1,2,3,4,5,16,18],extras:[
    ['Direct a sunglasses commercial','OnlyRJ','BS7MK5nqNrw'],
    ['Animate a phone ad to music','Derek Elliott','lZPedlX6CMw']
  ]},
  {name:'Mixamo retargeting',day:31,projects:[7,8,9],extras:[
    ['Retargeting and IK controls','Rokoko','PHrqv20yyK4'],
    ['Combine multiple actions in the NLA Editor','What Make Art','0Yz4eFFeaeA']
  ]},
  {name:'Character acting',day:46,projects:[10,11,12,17],extras:[
    ['Animate lip sync in pose mode','MK Graphics','h0ZVv2_aIEM'],
    ['Overlap, follow-through and overshoot','Pierrick Picaut','T5R4GT-cuz4']
  ]},
  {name:'Simulations & VFX',day:26,projects:[6,13,14,15],extras:[
    ['Build condensation with Geometry Nodes','Riley 3D','V-IBvaSGm8o'],
    ['Create a disintegration effect','Chong 3D','Hn6G_iUW6lk']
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
// Optional portfolio work uses its own stable task IDs, independent of daily practice.
export const portfolio=[
  [1,'headphones','Product ad','Headphones · Find the quiet','Derek Elliott','p2iloupX7S8','12 seconds · 16:9',
    'Sell the feeling of shutting out a noisy commute. Design a pair of headphones for a fictional audio brand.',
    ['0–3s · Match a pulsing light to street sounds. Track across the ear cushion stitching.',
     '3–8s · Fold the earcup into place. Drop the noise on contact and sweep a soft highlight over the headband.',
     '8–12s · Ease into a three-quarter view. Hold the brand name and one line of copy for two seconds.'],
    'Export a 1920 × 1080 spot, a still of the final frame and a wireframe comparison. Check that the idea reads on mute.'],
  [16,'drink','Product ad','Citrus soda · First drop','Riley 3D','XeZUdM7Ya6E','9 seconds · 9:16',
    'Launch a fictional citrus soda with a vertical ad. Make the flavor recognizable before the viewer sees the label.',
    ['0–2s · Follow a cold droplet down the can. Reflect the citrus color in the metal.',
     '2–6s · Rotate the can through a splash. Use a citrus slice passing the lens to hide the cut.',
     '6–9s · Land the can on a wet surface. Hold the label sharp and keep text inside the frame.'],
    'Render a 1080 × 1920 ad, a cover image and a short simulation breakdown. Preview the label at phone size.'],
  [31,'skincare','Product ad','Skincare · A slow reveal','RideBlenderl3d studio','tM9bNTyrgX0','15 seconds · 4:5',
    'Create a premium skincare launch for a fictional studio. Use soft reflections and restrained motion to suggest texture.',
    ['0–4s · Move a strip of light across an embossed lid. Reveal only part of the name.',
     '4–10s · Lift the lid on a slow arc. Match the rim of the jar to an overhead view of the cream.',
     '10–15s · Settle on the full package. Keep the label readable as the reflection fades.'],
    'Deliver a 1080 × 1350 ad and three stills. Show the lighting setup beside the final render in your case study.'],
  [46,'acting','Character acting','The message · Silent reaction','Blender Studio','B2exFQW77Xs','8 seconds · Close-up',
    'A character reads good news, notices someone watching and tries to hide a smile. Tell the story without dialogue.',
    ['0–2s · Film your own reference. Block a neutral pose, a quick eye movement and the moment the news registers.',
     '2–5s · Let the smile start on one side. Shift the gaze offscreen before turning the head.',
     '5–8s · Suppress the grin, then let it slip back. Hold the last expression long enough to read.'],
    'Export the final shot and a blocking comparison. Ask a viewer what the character was hiding before you explain it.'],
  [61,'prop','Character acting','The heavy case · Physical comedy','GarageFarm Academy','Nrc6RR_zyWA','10 seconds · Full body',
    'A confident traveler casually grabs a suitcase that is far heavier than expected. Sell the surprise through balance and timing.',
    ['0–3s · Stage a relaxed approach and one-handed reach. Match the hand to the handle before switching control.',
     '3–6s · Keep the case planted as the shoulder strains. Let the character check whether anyone saw.',
     '6–10s · Widen the stance and lift with both hands. Add a small recovery step and settle.'],
    'Render a full-body shot plus a side view of the contacts. Check for sliding feet, handle pops and fingers passing through the case.'],
  [76,'dialogue','Character acting','“I knew that” · Dialogue scene','Mark McKay','htSUzvC3drI','7 seconds · Dialogue',
    'Record yourself saying “Of course I knew that.” Play a character pretending to understand something they just heard.',
    ['0–2s · Hold a puzzled expression. Let the eyes search for an answer before the character speaks.',
     '2–5s · Block the jaw on the stressed syllables. Add a late nod that betrays the bluff.',
     '5–7s · Break eye contact. Let the smile fade and hold the awkward silence.'],
    'Export a clean dialogue shot with your own audio and a captioned cut. Credit the rig and put your best acting moment first in the reel.']
].map(([day,slug,topic,title,author,video,tools,goal,shots,practice])=>({
  day,slug,topic,title,author,tools,goal,shots,practice,track:'morning',id:taskKey(96000+day),url:'https://www.youtube.com/watch?v='+video
}));

export const posting=[
  ['morning',1,'Instagram','Prepare your artwork for Instagram','Marika Boniuk','Dy_po3-cA08',
    'Lead with a finished render, follow with a lighting comparison and finish with the wireframe. Check the crop and small text on your phone.',
    'Prepare a three-image carousel. Credit the assets and describe your role.',
    'How do you show quiet in a still image? For this self-initiated headphone ad, I used [lighting choice]. Swipe to see the setup.'],
  ['morning',16,'Reels','Edit a vertical product reel','Later','cmnFelpvw7c',
    'Open with the strongest half-second of your drink ad. Cut from the splash to the Blender viewport, then return to the finished shot.',
    'Make a vertical reel draft with a cover, short captions and a clear final frame. Check the preview with sound off.',
    'From a plain cylinder to a citrus soda spot. Here’s how I made [effect] in Blender. Personal concept ad. Which shot caught your eye?'],
  ['morning',46,'TikTok & Instagram','Share an acting breakdown','Viktor Frankling','Y9q2SLiDzQw',
    'Show the finished reaction first. Cut to your stepped poses, then play the polished performance beside them at the same speed.',
    'Prepare a before-and-after clip. Ask viewers what emotion they saw without giving away the scene.',
    'Can you tell what this character is thinking? I changed [one detail] between the blocking and the final pass. Rig credit: [artist].'],
  ['morning',76,'ArtStation','Publish a portfolio case study','Vertmode','EDfQJ4XSIQg',
    'Choose a thumbnail that reads at small size. Place the finished film first, followed by reference, blocking, lighting and credits.',
    'Draft an ArtStation project page. Name the brief, your role, the tools and one problem you solved.',
    '[Project name] is a personal Blender study in [skill]. I handled [roles]. The biggest challenge was [problem], so I tried [solution].'],
  ['evening',1,'GitHub & LinkedIn','Feature a coding project on LinkedIn','Kushal Vijay','xg3Na72y3FI',
    'Start with your frame counter or quiz. Give the repository a short description, one screenshot and instructions a new user can follow.',
    'Prepare a LinkedIn project link. Check the preview and test the public link while signed out before sharing.',
    'I built [tool] in Python to help [audience] do [task]. Try [example input] and check the result here: [public project link].'],
  ['evening',31,'AI portfolio','Explain a model with real results','Marina Wyss','rQo1vkCe8OE',
    'Turn your classifier into a short case study. Describe the data, one baseline, a measured result and a failure using fictional examples.',
    'Draft a LinkedIn post with one readable result chart and a caption explaining what the model still gets wrong.',
    'My [model] got [actual count] out of [test size] examples right. It missed [example]. Next I’ll test [change].'],
  ['evening',61,'Demo video','Record your AI assistant in action','Descript','1oRQkTsiBzs',
    'Record a 30-second demo with a sample client brief. Show the problem, enter one prompt and zoom in on the useful part of the answer.',
    'Trim pauses, add subtitles and review every frame for private details. Use your preferred screen recorder and editor.',
    'A client asks for an animation but leaves out the deadline. Watch how my local assistant handles the missing information.'],
  ['evening',76,'LinkedIn video','Post an AI engineering walkthrough','Raise Your Visibility Online','8_t53p5nzz4',
    'Prepare a video post about your PDF assistant. Show an answer alongside its source, then show what happens when the source lacks the answer.',
    'Preview your video, caption and project link on LinkedIn. Check who can see the post and share only when ready.',
    'Can an assistant answer questions about a 3D brief without guessing? I tested [question] against a sample PDF. Here’s the result and one limitation: [detail].']
].map(([track,day,topic,title,author,video,goal,practice,caption])=>({
  day,topic,title,author,goal,practice,caption,track,tools:track==='morning'?'Artwork':'AI engineering',
  id:taskKey((track==='morning'?97000:98000)+day),url:'https://www.youtube.com/watch?v='+video
}));
export const projects=[...builds,...portfolio,...posting];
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
  const text=item.tools?(item.caption?'Social media':item.shots?'Blender project':'Evening project')+' · '+item.title+' — '+item.practice:
    tracks[item.track].label+' · '+item.topic+' — Day '+item.day+' · '+item.practice;
  plan.tasks.push({id:item.id,text,date,done:'',weekly:false,goal:null});
}
