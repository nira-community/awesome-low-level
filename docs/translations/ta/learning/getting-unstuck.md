### சிக்கிக்கிட்டா என்ன பண்ணுறது?

Program எதிர்பார்த்த மாதிரி வேலை செய்யலனா எங்க தவறு என்று தெரியாம code முழுக்க மாற்றிக்கிட்டே இருக்கலாம். Function தவறான value return பண்ணுதுன்னு வச்சுக்கோங்க. முதல்ல அதுக்கு அனுப்புற arguments சரியா இருக்கான்னு பாருங்க. தவறான input போகுதுன்னா function-க்கு முன்னாடி நடக்குறதுல தான் விசாரிக்கணும்னு தெரிஞ்சிடும்.

முழு program-ல bug தேடுறதை விட சின்ன example-ல மறுபடியும் அதே problem வர வைக்க முடிஞ்சா காரணத்தைக் கண்டுபிடிக்க சுலபம். சம்பந்தமில்லாத code-ஐ எடுத்து வச்சு ஒரு particular input-ல reproduce பண்ணிப் பாருங்க. Pointers, function calls போன்றவை இருந்தா debugger-ல program ஓடுற ஒவ்வொரு கட்டத்திலும் values inspect பண்ணலாம். [Building and Debugging C Programs](../roadmap/build-and-debug-c.md)-ல examples இருக்கு.

யார்கிட்டயாவது உதவி கேட்டா நீங்க என்ன செய்ய முயற்சி பண்றீங்க, என்ன நடக்கணும்னு எதிர்பார்த்தீங்க, உண்மையில என்ன நடந்துச்சு என்பதை சொல்லுங்க. Build settings, error messages, problem reproduce பண்ணத் தேவையான code-ஐ சேருங்க. சின்ன example உருவாக்கும்போதே தவறு எங்கன்னு சில நேரம் தெரிஞ்சிடும். Fix கிடைச்சாலும் அது ஏன் வேலை செய்யுதுன்னு புரிஞ்சுட்டு உங்க program-ல test பண்ணுங்க.

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**
