#### ரெண்டும் எங்க overlap ஆகுது?

Game-ல rendering loop memory-ல இருந்து data வர்றதுக்காக நிறைய நேரம் காத்திருக்குதுன்னு வச்சுக்கோங்க. Data எப்படி அமைஞ்சிருக்குன்னு மாற்றி CPU cache-ல அதிக data கிடைக்க வைக்க முயற்சி பண்ணலாம். Game itself systems software இல்லை; ஆனா இந்த optimization low-level programming தான்.

Database server அல்லது [container runtime](https://en.wikipedia.org/wiki/OS-level_virtualization)-ஐ எடுத்துக்கோங்க. மற்ற software பயன்படுத்த services கொடுக்குறது இவற்றோட வேலை. CPU instructions, hardware registers-ஐ நேரடியா கையாளாம நிறைய parts எழுத முடியும்; ஆனாலும் அந்த parts ஒரு system-வோட பகுதிகளா தான் உருவாக்கப்படுது.

Kernel, device driver, device-ஐ control பண்ணுற firmware-ல இந்த ரெண்டு fields-உம் சந்திக்குது. Hardware-கூட நேரடியா interact பண்ணுற அதே software மற்ற programs-க்காக resources-ஐ manage பண்ணலாம்.

அதனால high-level program-க்கு நடுவுல சில low-level routines இருப்பது சாதாரணம். முழு project-க்கும் ஒரே label கொடுக்கணும்னு இல்லை.
