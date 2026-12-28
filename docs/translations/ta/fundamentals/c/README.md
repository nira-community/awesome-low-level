### C ஏன் கற்றுக்கொள்ள வேண்டும்?

உருவாகி 50 ஆண்டுகளுக்கு மேலானாலும், low-level programming-இல் [C](https://en.wikipedia.org/wiki/C_(programming_language)) இன்னும் முக்கியமான இடத்தில் இருக்கிறது. ஒரு program இயங்கும்போது computer-க்குள் உண்மையில் என்ன நடக்கிறது என்பதைப் புரிந்துகொள்ள C ஒரு சிறந்த தொடக்கம்.

C இன்னும் ஏன் பரவலாகப் பயன்படுகிறது என்பதற்கான சில காரணங்கள்:

- **பல வகையான சாதனங்களில் C இருக்கிறது.** சிறிய [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller) தொடங்கி embedded devices, desktop apps, servers, operating systems வரை எங்கும் இதைப் பார்க்கலாம்.

- **Runtime overhead குறைவு.** C-இல் [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)) கட்டாயமில்லை. எவ்வளவு memory தேவை, எப்போது allocate செய்வது, எப்போது release செய்வது என்பதைப் பெரும்பாலும் code-இல் நீங்களே குறிப்பிடுவீர்கள். Memory குறைவான சாதனங்களில் program எழுதும்போது இந்தத் தெளிவு மிகவும் கைகொடுக்கும்.

- **[ABI](https://en.wikipedia.org/wiki/Application_binary_interface) பரவலாக ஆதரிக்கப்படுகிறது.** Compile செய்யப்பட்ட code-இன் இரண்டு பகுதிகள் ஒன்றோடு ஒன்று எப்படிச் சேர்ந்து வேலை செய்ய வேண்டும் என்பதை ABI வரையறுக்கிறது. Functions எப்படி அழைக்கப்படுகின்றன, arguments மற்றும் return values எப்படி அனுப்பப்படுகின்றன, memory-இல் data எப்படி அமைக்கப்படுகிறது — இவை எல்லாம் இதில் அடங்கும்.

  ஒரு platform-இன் C ABI-ஐப் பின்பற்றினால், வேறொரு language-இல் எழுதிய program கூட C library function-ஐ அழைக்க முடியும். அதனால்தான் பல software-களின் interface C-இல் இருக்கும். உதாரணமாக, operating system தரும் [system calls](https://en.wikipedia.org/wiki/System_call)-ஐ நேரடியாகப் பயன்படுத்துவதற்குப் பதிலாக, C library wrappers வழியாக programs அவற்றை அணுகலாம்.

- **எழுதும் முறையை நீங்களே தேர்வு செய்யலாம்.** C ஒரு குறிப்பிட்ட programming style-ஐக் கட்டாயப்படுத்துவதில்லை. நீங்கள் தீர்க்கும் பிரச்சினைக்கு ஏற்ற மாதிரி code-ஐ அமைத்துக்கொள்ளலாம்.

- **பல software-களின் அடித்தளமாக C இருக்கிறது.** Operating systems, databases, compilers, developer tools, programming language implementations — இவற்றில் பல C-இல் எழுதப்பட்டவை அல்லது C-இன் தாக்கம் கொண்டவை. Python, Ruby, PHP, Perl போன்ற languages-இன் பல implementations பெரும்பாலும் C அல்லது C++-இல் எழுதப்பட்டவை.

  நவீன languages பலவற்றின் syntax மற்றும் கருத்துகள் C-இல் இருந்து வந்தவைதான். C கற்றுக்கொண்டால், Python, JavaScript, Java போன்றவற்றில் நீங்கள் பயன்படுத்தும் சில வசதிகளுக்குப் பின்னால் உண்மையில் என்ன நடக்கிறது என்பது தெளிவாகப் புரியும்.
