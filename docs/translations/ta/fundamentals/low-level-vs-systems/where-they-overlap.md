#### இரண்டும் எங்கு ஒன்றிணைகின்றன?

ஒரு game-இன் rendering loop-இல் data வருவதற்காக CPU அதிக நேரம் காத்திருக்கிறது என்று வைத்துக்கொள்வோம். அந்த data-வை memory-இல் வேறு மாதிரி அமைத்தால், CPU cache-இலிருந்தே அதிக data-வைப் பெற முடியும். பொதுவாக game-ஐ systems software என்று சொல்வதில்லை — ஆனால் அதில் நாம் செய்யும் இந்த optimization, low-level programming தான்.

மாறாக, ஒரு database server அல்லது [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization) மற்ற software பயன்படுத்தும் services-ஐத் தரும். அவற்றின் code பெரும்பாலும் hardware registers அல்லது CPU instructions-ஐ நேரடியாகக் கையாளாமல் இருக்கலாம். இருந்தாலும் மற்ற software சார்ந்திருக்கும் ஒரு system-ஐ உருவாக்குவதால், அது systems programming.

Kernel, device driver, அல்லது ஒரு சாதனத்தைக் கட்டுப்படுத்தும் firmware — இவற்றில்தான் இந்த இரண்டு துறைகளும் சந்திக்கின்றன. இவை hardware-உடன் நேரடியாக வேலை செய்வதோடு, மற்ற programs-க்குத் தேவையான resources-ஐயும் நிர்வகிக்கலாம்.

அதனால், ஒரு high-level program-இன் குறிப்பிட்ட சில பகுதிகளில் மட்டும் low-level code எழுதுவதும் இயல்பான விஷயம்தான். முழு project-ஐயும் இந்த இரண்டு வகைகளில் ஏதாவது ஒன்றில் சேர்க்க வேண்டியதில்லை.
