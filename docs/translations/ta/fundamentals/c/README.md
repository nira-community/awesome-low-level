### C ஏன் கத்துக்கணும்?

[C](https://en.wikipedia.org/wiki/C_(programming_language)) உருவாகி 50 வருஷத்துக்கு மேல ஆனாலும் low-level programming-ல இன்னும் அடிக்கடி பார்க்கிற ஒரு language. Software machine level-ல எப்படி வேலை செய்யுதுன்னு கத்துக்குறதுக்கும் நல்ல ஆரம்பம்.

C ஏன் இன்னும் இவ்வளவு முக்கியமா இருக்குன்னு பார்க்கலாம்:

- **எங்க வேணாலும் C-ஐ பார்க்கலாம்.** சின்ன [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller)-ல இருந்து embedded devices, desktop apps, servers, operating systems வரைக்கும் C பயன்படுத்தப்படுது.

- **Runtime overhead குறைவு.** C-க்கு [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)) கட்டாயம் இல்ல. Memory தேவைப்படும்போது allocate பண்ணி, வேலை முடிஞ்சதும் release பண்ணுறது பொதுவா நாமே தான். Memory குறைவா இருக்கிற hardware-ல program எந்த இடத்துல allocate பண்ணுது, எவ்வளவு நேரம் அந்த memory தேவைப்படுது என்பதைத் தெரிஞ்சு வச்சிருக்கிறது பயனுள்ளது.

- **[ABI](https://en.wikipedia.org/wiki/Application_binary_interface) பரவலா support பண்ணப்படுது.** ஒரு platform-ல compile ஆன code எப்படிப் பேசிக்கணும் என்பதை ABI வரையறுக்குது. Function calling convention, arguments எப்படி அனுப்புறது, return values, data layout இதுல அடங்கும்.

  இதே C ABI-ஐ follow பண்ணி இன்னொரு language-ல இருந்தும் C library function-ஐ call பண்ணலாம். அதனால application வேற language-ல எழுதப்பட்டிருந்தாலும் C interface இருக்கிறதை அடிக்கடி பார்க்கலாம். OS கொடுக்கிற [system calls](https://en.wikipedia.org/wiki/System_call)-க்கு C library wrappers இருந்தா program ஒரு familiar interface மூலமா அந்த services-ஐ பயன்படுத்த முடியும்.

- **எழுதுற விதத்துல flexibility இருக்கு.** ஒரு குறிப்பிட்ட programming style-ஐ C கட்டாயப்படுத்தாது; problem-க்கு ஏத்த மாதிரி code-ஐ அமைக்கலாம்.

- **நிறைய software-க்கு C அடிப்படையா இருக்கு.** Programming languages, operating systems, databases, compilers, developer tools பல C-ல எழுதப்பட்டிருக்கு அல்லது C-வோட influence இருக்கு. Python, Ruby, PHP, Perl implementations கூட பெரும்பாலும் C அல்லது C++-ல எழுதப்பட்டவை.

  Modern languages பல C-ல இருந்து syntax, ideas எடுத்திருக்காங்க. C தெரிஞ்சிருந்தா Python, JavaScript, Java மாதிரியான languages-ல அந்த வசதிகள் எங்கிருந்து வந்தன, பின்னாடி என்ன நடக்குது என்பதைப் புரிஞ்சுக்கலாம்.
