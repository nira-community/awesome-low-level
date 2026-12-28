### Low-Level Programming vs Systems Programming

low-level programming மற்றும் programming அமைப்புகள் என்ற சொற்கள் பெரும்பாலும் ஒன்றுக்கொன்று மாற்றாகப் பயன்படுத்தப்படுவதை நீங்க அடிக்கடி காண்பீர்கள். software அமைப்புகளில் பெரும்பாலானவை low-level languages-ல் எழுதப்பட்டிருப்பதே இதற்கு முக்கியக் காரணம், இருப்பினும் இந்த இரண்டு சொற்களும் ஒரே விஷயத்தை அவசியமாகக் குறிக்காது.

நாம **low-level programming** பற்றிப் பேசும்போது, ஒரு program இயந்திர மட்டத்தில் எப்படி செயல்படுகிறது என்பதில் நாம பொதுவாக் கவனம் செலுத்துகிறோம். example-ஆ, data-இன் array உடன் பணிபுரியும்போது, memory-இல் கூறுகள் எப்படி அடுக்கப்பட்டுள்ளன, அவை எவ்வளவு இடத்தை எடுத்துக்கொள்கின்றன, அல்லது CPU அவற்றை எப்படி அணுகுகிறது என்பதில் நீங்க ஆர்வமாக இருக்கலாம். நீங்க registers, instructions மற்றும் pointers உடன் நேரடியாகவும் பணியாற்றலாம். இவை high-level மொழிகள் பெரும்பாலும் abstraction-இன் ஒரு மேலான மட்டத்தில் நீங்க கையாள அனுமதிக்கும் விஷயங்களாகும்.

**[Systems programming](https://en.wikipedia.org/wiki/Systems_programming)** என்பது மற்ற software-கள் சார்ந்திருக்கும் software-இன் மேம்பாட்டைக் குறிக்கிறது. Operating systems, compilers, சாதன ஓட்டுநர்கள், databases, [runtimes](https://en.wikipedia.org/wiki/Runtime_system), வலையமைப்பு software மற்றும் சேவையகங்கள் ஆகியவை இதற்கு சில examples.

இப்போது, நீங்க சிஸ்டம்ஸ் software எழுதுகிறீர்கள் என்பதற்காக, உங்கள் program-இன் ஒவ்வொரு பகுதியும் குறைந்த மட்டத்தில் எழுதப்பட வேண்டும் என்று அர்த்தமல்ல. example-ஆ, ஒரு சர்வர் அதன் memory-ஐ கைமுறையாக நிர்வகிக்க வேண்டிய அவசியமின்றி கோ (Go) மொழியில் எழுதப்படலாம், அதுவும் சிஸ்டம்ஸ் programming-இன் கீழ் வரும். அதேபோல், ஒரு அப்ளிகேஷனின் பகுதிகளை மேம்படுத்தும்போது நீங்க low-level programming பண்ணலாம், அது அவசியமாக சிஸ்டம்ஸ் software ஆக இருக்க வேண்டாம்.

**Resources / படிக்க வேண்டியவை**

- **[What Is Systems Programming, Really?](https://willcrichton.net/notes/systems-programming/)**
