#### இரண்டும் எங்கு ஒன்றிணைகின்றன?

ஒரு game-இன் rendering loop-இல் CPU data வருவதற்காக அதிக நேரம் காத்திருக்கிறது என வைத்துக்கொள்வோம். Data-வை memory-இல் வேறு விதமாக அமைத்தால் CPU cache-இலிருந்து அதிகமான data-வைப் பெற முடியும். Game பொதுவாக systems software என வகைப்படுத்தப்படுவதில்லை. ஆனால் அதில் நாம் செய்யும் இந்த optimization low-level programming ஆகும்.

மாறாக database server அல்லது [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization) மற்ற software பயன்படுத்தக்கூடிய services-ஐ வழங்குகின்றன. அவற்றின் code பெரும்பாலும் hardware registers அல்லது CPU instructions-ஐ நேரடியாகக் கையாளாமல் இருக்கலாம். இருந்தாலும் மற்ற software சார்ந்திருக்கும் system-ஐ உருவாக்குவதால் இது systems programming ஆகும்.

Kernel, device driver அல்லது ஒரு சாதனத்தைக் கட்டுப்படுத்தும் firmware ஆகியவற்றில் இந்த இரண்டு துறைகளும் சந்திக்கின்றன. இவை hardware-உடன் நேரடியாக வேலை செய்வதோடு மற்ற programs-க்குத் தேவையான resources-ஐயும் நிர்வகிக்கலாம்.

எனவே ஒரு high-level program-இன் குறிப்பிட்ட பகுதிகளில் மட்டும் low-level code எழுதுவதும் இயல்பானது. முழு project-ஐயும் இந்த இரண்டு வகைகளில் ஏதாவது ஒன்றில் சேர்க்க வேண்டியதில்லை.
