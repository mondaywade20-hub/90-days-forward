// Keep the example films and the viewer's independent practice briefs distinct.
// The four-shot links use the chapter starts published by Tech Deep Dive.
export const filmGuides=[
  {
    course:'cat', key:103001, label:'Cat animation', author:'PIXXO 3D',
    intro:'Three beginner videos. Build the same cat from scratch, then give it a reaction of your own.',
    note:'This series uses an older version of Blender. Some menus may have moved. Save a new copy of the same file after each part.',
    steps:[
      ['32TcsS1rs4E','Model your cat','Follow the modeling demonstration. Pause after each shape and build it in Blender.',[
        'Start a new file and save it as Cat-01.blend. Make the big head and body shapes before adding details.',
        'Check the front and side views. Give your cat a distinctive silhouette, such as one folded ear.',
        'Save the model and a screenshot. Keep this file for the next video.'
      ],'You can recognize your cat from both the front and side.'],
      ['gJ1h_BMsrEI','Rig and animate a reaction','Watch how the instructor connects the controls to the cat and sets key poses.',[
        'Open Cat-01 and save a copy as Cat-02.blend. Follow the rigging steps. Move one control at a time and undo the test pose.',
        'Animate the cat hearing a tap. At 24 fps, key a resting pose at frame 1, a quick turn at 13 and a curious tilt at 37.',
        'Hold the tilt through frame 48. Play the two seconds on repeat. Fix any sliding or unexpected stretching.'
      ],'The cat notices something even with the sound off.'],
      ['Uu-Hbn6KXSU','Light and render the scene','Follow the materials, lighting and final render in Part 3. Use your animated cat from Part 2.',[
        'Save as Cat-03.blend. Pick your own coat colors. Place the camera so the eyes and ears stay visible throughout the turn.',
        'Render frames 1, 13 and 37 as stills. Adjust the light until the eyes read clearly in all three.',
        'Render frames 1–48 into a fresh folder. Play the result, then add a tap just before the turn and export a video.'
      ],'Play your two-second reaction on your phone. Check the timing and save one still for your portfolio.']
    ]
  },
  {
    course:'shots', key:104001, label:'Four-shot film', author:'Tech Deep Dive', video:'oVgoVZDXjAY',
    intro:'One video in nine chapters. Make a 20-second film with four shots, camera cuts and sound.',
    note:'Each link starts at the matching chapter. Pause at the next chapter, finish the step in Blender and return here. Keep all four shots in one scene.',
    steps:[
      [29,'Plan a tiny story','Watch the shot planning, then choose a goal and a surprise for your own character.',[
        'Save a new file as Signal.blend. Choose 24 fps and set the frame range to 1–480.',
        'Try this story or write your own. A tiny courier finds a silent beacon, reaches it, presses a switch and sees a second light answer.',
        'Draw four panels. Give each one five seconds. Note the starting frames 1, 121, 241 and 361.'
      ],'You have four drawings that tell the story without words.'],
      [93,'Build a small set','Follow the simple-shape demonstration. Adapt the room to your own location.',[
        'Add a floor and a backdrop. Make a path across the floor from the starting point to the switch.',
        'Use cylinders for the switch and a simple tower for the beacon. Keep the switch separate so it can move.',
        'Leave space for a small answering light in the distance. Save your scene.'
      ],'From a wide view, you can see the starting point and the destination.'],
      [176,'Make your main character','Build a simple character with a clear expression. Keep it easy to move.',[
        'Shape a rounded box or capsule. Put its pivot at the bottom so it can tip without sinking into the floor.',
        'Add eyes and one original detail, such as a mail pouch. Parent these parts to the body.',
        'Move the body and check that all the parts follow. Undo the test move.'
      ],'You can pose the whole courier by moving one object.'],
      [263,'Choose colors that tell the story','Follow the material setup. Make the important object stand out.',[
        'Give the set a quiet color and the courier a contrasting one.',
        'Pick one bright accent for the switch. Repeat it on the beacon.',
        'Check the scene at thumbnail size and simplify any distracting surfaces.'
      ],'You can spot both the courier and the switch in a small preview.'],
      [319,'Light the reveal','Create a dim opening and a brighter ending using the lighting demonstration.',[
        'Add a soft area light that leaves the eyes visible. Check the scene in rendered view.',
        'Place a warm light inside the beacon. Test how it looks on the courier, then start it at zero power.',
        'Place a second light in the distance for the reply. Test both states and save.'
      ],'Both the dark and bright versions are readable.'],
      [396,'Animate the four beats','Pause after each main pose. Keep the movement simple until the timing works.',[
        'Frames 1–120 show the courier noticing the switch. On 121–240, key the approach with a small hop.',
        'On 241–360, land on the switch and lower it slightly at contact. Keep the feet or base on the surface.',
        'Key the beacon from dark to bright just after frame 361. Delay the distant reply until frame 420. Hold the final reaction.'
      ],'Play all 480 frames. The contact happens before the light comes on.'],
      [492,'Cut between four cameras','Follow the camera-marker demonstration to change shots automatically.',[
        'Make four cameras for the wide view, approach, switch close-up and final reveal. Name them in order.',
        'At frames 1, 121, 241 and 361, bind the matching camera to a timeline marker as shown.',
        'Play through every cut in camera view. Keep the courier moving in the same screen direction.'
      ],'Playback changes cameras three times without any manual switching.'],
      [566,'Render the frames','Follow the image-sequence render so you can resume if a render stops.',[
        'Set a new output folder, PNG format and frames 1–480. Start with a small test resolution.',
        'Render one still per camera. Fix clipping, missing lights and any hidden objects before rendering everything.',
        'Render the animation. Check that the files run in order from frame 1 through 480.'
      ],'Your folder contains a complete sequence without missing frames.'],
      [625,'Add sound and export','Use Blender’s Video Sequencer to assemble your frames and create the final MP4.',[
        'Save your scene first. Open a new Video Editing file, set 24 fps and import the images as one sequence starting at frame 1.',
        'Record your own click and two soft chimes. Line them up with the switch, the first light and the reply.',
        'Export frames 1–480 as MPEG-4 with H.264 video and AAC sound. Play the MP4 outside Blender.'
      ],'Your finished film runs for 20 seconds, with all four shots and audible effects.']
    ]
  }
];

// Original prompts for one optional short film, in five-day production stages.
export const filmStages=[
  ["xQ9i4pp93Tk","Pixel Bender","Plan a film you can finish","Choose your own idea or try Last Light. A little ring lamp wants a paper flower to open again after sunset. Limit the film to one desk, six shots and 30–45 seconds."],
  ["I-zvS2fJTm8","Bloop Animation","Give the story a turn","Write three beats. The flower folds at dusk. The lamp shines straight down and misses it. A reflection in a hand mirror opens the petals. Sketch the last image first."],
  ["nWF3mSTMTXo","CBaileyFilm","Draw the six shots","Use Grease Pencil to draw a wide desk, closing petals, the lamp noticing, its failed attempt, a glint in the mirror and the final bloom. Check the story without dialogue."],
  ["H10rQoSg41c","Spitfire Storyboards","Time the storyboard","Cut your panels into an animatic at 24 fps. Try shot lengths of 5, 4, 5, 7, 6 and 8 seconds. Watch the 35-second cut on mute and trim any confusing pause."],
  ["0nlgjKjMKyc","CBaileyFilm","Stage the action in 3D","Block the desk, lamp, mirror and flower with simple shapes. Set the six cameras. Keep the flower on the same side of the frame so the viewer can follow the beam."],
  ["JckDEblB7gc","Pierrick Picaut","Organize the production","Name shots 010 through 060. Set up folders for assets, shots, previews and sound. Test one change to a shared prop and check the result in two shots."],
  ["UWyER_hax_A","Blender Made Easy","Build the miniature set","Model just the desk and window visible to the camera. Fold three paper petals around a common center. Place the mirror where it can redirect light onto them."],
  ["_yVCIYMEugc","Learn 2 Animate","Design a character from shapes","Make an original ring-shaped light on a sliding rail. Give it a tilting head and a dimmer. Test its silhouette against the dark window before adding details."],
  ["9_m3bsJGzvQ","Learn 2 Animate","Rig the lamp and petals","Set pivots for the carriage, tilt and petals. Add simple controls for the lamp and flower. Save three poses showing curiosity, disappointment and surprise."],
  ["u4b42qn-hmk","TutsByKai","Block the performance","Key the lamp noticing the flower, reaching and missing. Use stepped keys to test the poses against the animatic. Keep even the wide shot readable without sound."],
  ["vqG8Qgci-o8","Manny Van Delight","Make the change of heart clear","Slow the droop after the failed attempt. Hold for a beat, then snap toward the glint. Refine the motion curves and let the flower open one petal at a time."],
  ["g_YOqMaoIyE","Proj Prod Blender","Direct the viewer’s eye","Test a focus shift from the lamp to the mirror in shot 050. Try a static camera too. Choose the version that makes the reflected light easiest to follow."],
  ["si7UAgvBd4Y","Polyfjord","Light dusk and the reveal","Create a cool window light and a warm lamp. Aim a small light from the mirror toward the flower for the reflected glow. Match brightness on both sides of each cut."],
  ["LPbUuMs2i20","tutor4u","Render a recoverable sequence","Render a short PNG sequence first. Estimate the full render time, adjust settings and render each shot into its own folder. Check for missing or flickering frames."],
  ["jiXB5X1S1AI","Blender","Cut the finished shots","Replace storyboard panels with the rendered image sequences. Check frame rate and continuity. Trim the cut until the pause before the bloom feels deliberate."],
  ["elcOxmCBr3U","Insider","Record the sound effects","Record your own paper rustle, soft switch click and sliding sound. Capture a few seconds of quiet room tone. Match each sound to a specific action."],
  ["gkaAcCr_h6U","Woolly Bugger Pictures","Finish the edit in Blender","Sync the effects in the Video Sequencer. Lower the room tone under the glint and listen on phone speakers. Add a short title and credit any collaborators."],
  ["1E7JHf5iI4o","Blender","Deliver your first short","Export a 1080p MP4 with sound. Watch it through on a phone and PC. Save a poster still, the final film and a short storyboard-to-render comparison for your portfolio."]
];

// Recovered from 31e4853. Preserve all 18 tutorials and their five exercises each.
export const originalCoding=[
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
  ];
