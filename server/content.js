// Each string is English | Tamil | Thanglish. Choices use the same format.
const item=(q,...o)=>({q:q.split('|'),o:o.map(x=>x.split('|'))});
export const decks={
 truth:[
 item('What was your first impression of me?|என்னை முதலில் பார்த்தபோது என்ன நினைத்தாய்?|Ennai first paatha appo enna ninaicha?','Send your partner a sweet voice note.|ஒரு இனிய குரல் செய்தி அனுப்பு.|Oru sweet voice note anuppu.'),
 item('Which little thing I do makes you smile?|என்னுடைய எந்த சிறிய செயல் உன்னை சிரிக்க வைக்கிறது?|Naan panra endha chinna vishayam smile vara vaikkudhu?','Give your partner three genuine compliments.|மூன்று மனமார்ந்த பாராட்டுகள் சொல்.|Moonu genuine compliments sollu.'),
 item('What memory would you replay?|எந்த நினைவை மீண்டும் அனுபவிக்க விரும்புகிறாய்?|Endha memory replay pannanum?','Make a funny face for your partner.|வேடிக்கையான முகபாவனை செய்.|Oru funny face pannu.'),
 item('What is something you have always wanted to tell me?|என்னிடம் எப்போதும் சொல்ல விரும்பிய விஷயம் என்ன?|Enkitta eppovum solla ninaicha vishayam enna?','Invent a cute nickname for your partner.|ஒரு செல்லப் பெயர் உருவாக்கு.|Oru cute nickname vai.'),
 item('What is your favorite thing about our relationship?|நம் உறவில் உனக்குப் பிடித்தது என்ன?|Namma relationship la favourite enna?','Describe your partner in three words.|உன் துணையை மூன்று வார்த்தைகளில் விவரி.|Partner ah moonu vaarthai la describe pannu.')],
 know:[
 item('My ideal weekend?|எனக்குப் பிடித்த வார இறுதி?|En ideal weekend?','Stay home|வீட்டில்|Veetla','Go exploring|சுற்றிப் பார்க்க|Sutha polam','Meet friends|நண்பர்களுடன்|Friends kooda'),
 item('My favorite surprise?|எனக்குப் பிடித்த ஆச்சரியம்?|En favourite surprise?','Love letter|காதல் கடிதம்|Love letter','Food|உணவு|Saapadu','A trip|பயணம்|Trip'),
 item('When I feel stressed, what helps most?|மன அழுத்தத்தில் எனக்கு எது உதவும்?|Stress la enakku edhu help?','A hug|அணைப்பு|Hug','Quiet time|அமைதி|Quiet time','Talking|பேசுவது|Pesuradhu'),
 item('My dream holiday?|என் கனவு விடுமுறை?|En dream holiday?','Beach|கடற்கரை|Beach','Mountains|மலை|Malai','City|நகரம்|City'),
 item('My favorite kind of message?|எனக்குப் பிடித்த செய்தி?|En favourite message?','Good morning|காலை வணக்கம்|Good morning','Random funny meme|நகைச்சுவை படம்|Funny meme','Long love note|காதல் கடிதம்|Love note')],
 secret:[
 item('Choose your perfect date night.|சிறந்த டேட் இரவைத் தேர்வு செய்.|Perfect date night choose pannu.','Movie and cuddles|படமும் அணைப்பும்|Movie and cuddles','Midnight drive|இரவு பயணம்|Midnight drive'),
 item('A dream trip together?|ஒன்றாக ஒரு கனவு பயணம்?|Onna dream trip?','Hill station|மலை வாசஸ்தலம்|Hill station','Beach villa|கடற்கரை வீடு|Beach villa'),
 item('Pick a little treat.|ஒரு சிறிய விருந்து?|Oru treat choose pannu.','Ice cream|ஐஸ்கிரீம்|Ice cream','Hot chocolate|சூடான சாக்லேட்|Hot chocolate'),
 item('Our next hobby together?|அடுத்த பொழுதுபோக்கு?|Namma next hobby?','Cooking|சமையல்|Cooking','Dancing|நடனம்|Dance'),
 item('A perfect Sunday morning?|சிறந்த ஞாயிறு காலை?|Perfect Sunday morning?','Sleep in|தாமதமாக எழுதல்|Late ah ezhundhirikradhu','Breakfast outside|வெளியே காலை உணவு|Breakfast outside')],
 flirty:[
 item('Send a message that would make your partner blush.|உன் துணையை வெட்கப்பட வைக்கும் செய்தி அனுப்பு.|Partner blush aagura maari message anuppu.'),
 item('Describe your favorite way to be shown affection.|அன்பை எப்படி வெளிப்படுத்தினால் பிடிக்கும்?|Affection epdi kaamicha pidikkum?'),
 item('Give your partner a charming imaginary date invitation.|அழகான கற்பனை டேட் அழைப்பு கொடு.|Cute imaginary date invitation kudu.'),
 item('Hold hands for a moment, or send a virtual heart.|கைகளைப் பிடி அல்லது இதயம் அனுப்பு.|Kai pudichuko illa virtual heart anuppu.'),
 item('Tell your partner what makes them attractive to you.|உன் துணையில் உன்னை ஈர்ப்பது என்ன என்று சொல்.|Partner la unna attract panradhu enna nu sollu.')],
 deep:[
 item('What would make our next year feel meaningful?|அடுத்த வருடம் நமக்கு அர்த்தமுள்ளதாக இருக்க என்ன செய்யலாம்?|Next year meaningful ah irukka enna pannalam?'),
 item('When do you feel most understood by me?|எப்போது நான் உன்னை நன்றாக புரிந்துகொள்வதாக உணர்கிறாய்?|Naan unna purinjikaren nu eppo feel panra?'),
 item('What small tradition should we start?|எந்த சிறிய பழக்கத்தை ஒன்றாக தொடங்கலாம்?|Enna chinna tradition start pannalam?'),
 item('What is a dream you want us to support together?|நாம் சேர்ந்து ஆதரிக்க வேண்டிய கனவு என்ன?|Onna support panna vendiya dream enna?'),
 item('How can I make you feel more appreciated?|உன்னை மேலும் மதிப்பதாக எப்படி உணர வைக்கலாம்?|Unna more appreciated ah epdi feel panna vaikkalam?')],
 wheel:[
 item('Memory: share one moment you never want to forget.|நினைவு: மறக்க விரும்பாத ஒரு தருணம்.|Memory: marakka mudiyadha oru moment share pannu.'),
 item('Compliment: say something you admire about your partner.|பாராட்டு: உன் துணையில் ரசிக்கும் ஒன்றை சொல்.|Compliment: partner la admire panra oru vishayam sollu.'),
 item('Laugh: tell your worst joke.|சிரிப்பு: ஒரு மோசமான நகைச்சுவை சொல்.|Laugh: mokka joke sollu.'),
 item('Dream: plan an imaginary holiday in 30 seconds.|கனவு: 30 விநாடிகளில் கற்பனை பயணத்தை திட்டமிடு.|Dream: 30 seconds la imaginary trip plan pannu.'),
 item('Gratitude: thank your partner for something small.|நன்றி: ஒரு சிறிய விஷயத்திற்கு நன்றி சொல்.|Gratitude: chinna vishayathukku thanks sollu.')],
 battle:[
 item('Which planet is known as the Red Planet?|சிவப்பு கிரகம் எது?|Red Planet edhu?','Mars|செவ்வாய்|Mars','Venus|வெள்ளி|Venus','Jupiter|வியாழன்|Jupiter'),
 item('How many sides does a hexagon have?|அறுகோணத்திற்கு எத்தனை பக்கங்கள்?|Hexagon ku ethana sides?','6','5','8'),
 item('Which animal is the largest mammal?|மிகப்பெரிய பாலூட்டி எது?|Largest mammal edhu?','Blue whale|நீல திமிங்கிலம்|Blue whale','Elephant|யானை|Elephant','Giraffe|ஒட்டகச்சிவிங்கி|Giraffe'),
 item('What is 12 × 8?|12 × 8 என்ன?|12 × 8 enna?','96','88','108'),
 item('Which ocean is the largest?|மிகப்பெரிய பெருங்கடல் எது?|Largest ocean edhu?','Pacific|பசிபிக்|Pacific','Atlantic|அட்லாண்டிக்|Atlantic','Indian|இந்திய|Indian')],
 date:[
 item('Each suggest a date under ₹500. Pick one together.|₹500 க்குள் ஒரு டேட் யோசனை சொல்லி ஒன்றை தேர்வு செய்.|₹500 kulla date idea solli onna choose pannunga.'),
 item('Create a three-song playlist for each other.|ஒருவருக்கொருவர் மூன்று பாடல்கள் தேர்வு செய்.|Oru three-song playlist create pannunga.'),
 item('Choose a recipe you would love to cook together.|ஒன்றாக சமைக்க விரும்பும் உணவை தேர்வு செய்.|Onna cook panna favourite recipe choose pannunga.'),
 item('Take or share a photo of something that reminds you of each other.|ஒருவரை ஒருவர் நினைவூட்டும் படத்தை பகிர்.|Partner nyabagam vara photo share pannunga.'),
 item('Plan a ten-minute phone-free conversation, or a video call.|பத்து நிமிட உரையாடல் அல்லது வீடியோ அழைப்பு திட்டமிடு.|Ten-minute chat illa video call plan pannunga.')]
};
export const modes=['truth','know','secret','flirty','deep','wheel','battle','date','surprise'];
export const local=(a,l)=>a?.[l]??a?.[0]??'';
