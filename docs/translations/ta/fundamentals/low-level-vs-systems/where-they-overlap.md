#### இரண்டும் எங்கு ஒன்றிணைகின்றன?

Game-இல் rendering loop memory-இல் இருந்து data வருவதற்காக அதிக நேரம் காத்திருக்கிறது என வைத்துக்கொள்வோம். Data எப்படி அமைந்துள்ளது என்று மாற்றி CPU cache-இல் அதிக data கிடைக்க வைக்க முயற்சி செய்யலாம். Game itself systems software இல்லை; ஆனால் இந்த optimization low-level programming தான்.

Database server அல்லது [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization)-ஐ எடுத்துக்கொள்ளுங்கள். மற்ற software பயன்படுத்த services கொடுப்பது இவற்றின் வேலை. CPU instructions, hardware registers-ஐ நேரடியாகக் கையாளாமல் நிறைய பகுதிகள் எழுத முடியும்; ஆனாலும் அந்த பகுதிகள் ஒரு system-இன் பகுதிகளாக தான் உருவாக்கப்படுகிறது.

Kernel, device driver, device-ஐ control செய்யும் firmware-இல் இந்த இரண்டு துறைகளும் சந்திக்கிறது. Hardware-உடன் நேரடியாக interact செய்யும் அதே software மற்ற programs-க்காக resources-ஐ manage செய்யலாம்.

அதனால் high-level program-க்கு நடுவில் சில low-level routines இருப்பது சாதாரணம். முழு project-க்கும் ஒரே label கொடுக்க வேண்டியதில்லை.
