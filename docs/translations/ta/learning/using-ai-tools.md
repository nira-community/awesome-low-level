### AI tools-ஐ பயன்படுத்துறது

Debug பண்ண முடியாத code-ஐ AI tool-க்கு கொடுத்தா வேலை செய்யுற மாதிரி இன்னொரு code கொடுக்கலாம். ஆனா original code ஏன் வேலை செய்யலனு உங்களுக்கு இன்னும் புரியாம இருக்கலாம். அதனால முதல்ல problem-ஐ நீங்களே குறுக்கி, AI தர்ற explanation பொருந்துதான்னு பார்க்குற அளவுக்கு புரிஞ்சுக்க முயற்சி பண்ணுங்க.

Error message விளக்கம், ஒரு concept-ஐ வேற விதமா புரிய வைப்பது, documentation தேடுறது, உங்க reasoning-ல இருக்கக்கூடிய தவறைச் சுட்டிக் காட்டுறது போன்றவற்றுக்கு AI பயனுள்ளது. Syntax அல்லது [API](https://en.wikipedia.org/wiki/API) எப்படி வேலை செய்யுதுன்னு கேட்கலாம். API, language standard, machine behavior பற்றிய பதில்களை actual documentation-கூட சரிபார்க்கணும்.

Solution கிடைச்சதும் அப்படியே paste பண்ணிடாதீங்க. அது ஏன் problem-ஐ சரி செய்யுதுன்னு பார்த்து உங்க code-ல test பண்ணுங்க. சில நேரம் answer கேட்காம hint மட்டும் கேட்டு நீங்களே fix பண்ணுறது நல்ல practice. இன்னொரு program-ல அதே மாதிரி problem வந்தாலும் எப்படி அணுகணும்னு தெரியும்.

C-ல program compile ஆகி எதிர்பார்த்த output கொடுத்தாலும் memory சரியா கையாளப்பட்டிருக்குன்னோ undefined behavior இல்லன்னோ உறுதி இல்ல. AI generate பண்ணிய code-க்கும் அதே தான். [How to Stay Safe in C](../fundamentals/c/safety.md)-ல இருக்கிற compiler warnings, sanitizers பயன்படுத்துங்க; தெரியாத function-க்கு [documentation](reading-documentation-and-source-code.md) பாருங்க. Code புரியலனா சின்ன parts-ஆ பிரிச்சு test பண்ணிப் பாருங்க.
