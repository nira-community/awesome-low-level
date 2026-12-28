### C ஏன் கற்றுக்கொள்ள வேண்டும்?

[C](https://en.wikipedia.org/wiki/C_(programming_language)) உருவாகி 50 ஆண்டுகளுக்கு மேல் ஆகியும் low-level programming-இல் இன்னும் அடிக்கடி பார்க்கும் ஒரு language. Software machine level-இல் எப்படி வேலை செய்கிறது என்று கற்றுக்கொள்வதற்கும் நல்ல தொடக்கம்.

C ஏன் இன்னும் இவ்வளவு முக்கியமாக இருப்பதைப் பார்க்கலாம்:

- **எங்கு வேண்டுமானாலும் C-ஐ பார்க்கலாம்.** சிறிய [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller)-இல் இருந்து embedded devices, desktop apps, servers, operating systems வரை C பயன்படுத்தப்படுகிறது.

- **Runtime overhead குறைவு.** C-க்கு [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)) கட்டாயம் இல்லை. Memory தேவைப்படும்போது allocate செய்து, வேலை முடிந்ததும் release செய்வது பொதுவாக நாமே தான். Memory குறைவாக இருக்கும் hardware-இல் program எந்த இடத்தில் allocate செய்கிறது, எவ்வளவு நேரம் அந்த memory தேவைப்படுகிறது என்பதைத் தெரிந்து வைத்திருப்பது பயனுள்ளது.

- **[ABI](https://en.wikipedia.org/wiki/Application_binary_interface) பரவலாக support செய்யப்படுகிறது.** ஒரு platform-இல் compile ஆன code எப்படிப் தொடர்புகொள்ள வேண்டும் என்பதை ABI வரையறுக்கிறது. Function calling convention, arguments எப்படி அனுப்புவது, return values, data layout இதில் அடங்கும்.

  இதே C ABI-ஐ பின்பற்றி இன்னொரு language-இல் இருந்தும் C library function-ஐ call செய்யலாம். அதனால் application வேறு language-இல் எழுதப்பட்டிருந்தாலும் C interface இருப்பதை அடிக்கடி பார்க்கலாம். OS கொடுக்கும் [system calls](https://en.wikipedia.org/wiki/System_call)-க்கு C library wrappers இருந்தால் program ஒரு பழக்கமான interface மூலம் அந்த services-ஐ பயன்படுத்த முடியும்.

- **எழுதும் விதத்தில் flexibility இருக்கிறது.** ஒரு குறிப்பிட்ட programming style-ஐ C கட்டாயப்படுத்தாது; சிக்கலுக்கு ஏத்த போன்ற code-ஐ அமைக்கலாம்.

- **நிறைய software-க்கு C அடிப்படையாக இருக்கிறது.** Programming languages, operating systems, databases, compilers, developer tools பல C-இல் எழுதப்பட்டுள்ளது அல்லது C-இன் influence இருக்கிறது. Python, Ruby, PHP, Perl implementations கூட பெரும்பாலும் C அல்லது C++-இல் எழுதப்பட்டவை.

  Modern languages பல C-இல் இருந்து syntax, யோசனைகள் எடுத்துள்ளனர். C தெரிந்திருந்தால் Python, JavaScript, Java போன்ற languages-இல் அந்த வசதிகள் எங்கிருந்து வந்தன, பின்னர் என்ன நடக்கிறது என்பதைப் புரிந்துகொள்ளலாம்.
