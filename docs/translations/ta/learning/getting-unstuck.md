### சிக்கல் ஏற்பட்டால் என்ன செய்வது?

Program எதிர்பார்த்தபடி வேலை செய்யாவிட்டால் எங்கு தவறு என்று தெரியாமல் code முழுவதும் மாற்றிக்கொண்டே இருக்கலாம். ஒரு function தவறான value-ஐ return செய்கிறது என வைத்துக்கொள்வோம். முதலில் அதற்கு அனுப்பும் arguments சரியாக இருக்கிறதா என்று பாருங்கள். தவறான input செல்கிறது என்றால் function-ஐ அழைப்பதற்கு முன்பு நடக்கும் operations-ஐ ஆராய வேண்டும் என்பது புரியும்.

முழு program-இல் bug தேடுவதை விட சிறிய example-இல் மீண்டும் அதே சிக்கல் வர வைக்க முடிந்தால் காரணத்தைக் கண்டுபிடிக்க எளிது. சம்பந்தமில்லாத code-ஐ எடுத்து வைத்து ஒரு குறிப்பிட்ட input-இல் reproduce செய்து பாருங்கள். Pointers, function calls போன்றவை இருந்தால் debugger-இல் program இயங்கும் ஒவ்வொரு கட்டத்திலும் values inspect செய்யலாம். [Building and Debugging C Programs](../roadmap/build-and-debug-c.md)-இல் examples இருக்கிறது.

யாரிடமாவது உதவி கேட்டால் நீங்கள் என்ன செய்ய முயற்சி செய்கிறீர்கள், என்ன நடக்க வேண்டும் என்று எதிர்பார்த்தீர்கள், உண்மையில் என்ன நடந்தது என்பதை சொல்லுங்கள். Build settings, error messages, சிக்கல் reproduce செய்யத் தேவையான code-ஐ சேருங்கள். சிறிய example உருவாக்கும்போதே தவறு எங்கு என்று சில நேரம் தெரிந்துவிடும். Fix கிடைத்தாலும் அது ஏன் வேலை செய்கிறது என்று புரிந்துகொண்டு உங்கள் program-இல் test செய்யுங்கள்.

**Resources**

- **[A Debugging Manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)**
- **[Debugging and Profiling](https://missing.csail.mit.edu/2026/debugging-profiling/)**
- **[How to Create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)**
