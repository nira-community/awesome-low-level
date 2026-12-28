### C ஏன் கற்றுக்கொள்ள வேண்டும்?

[C](https://en.wikipedia.org/wiki/C_(programming_language)) உருவாக்கப்பட்டு 50 ஆண்டுகளுக்கு மேல் ஆகியும் low-level programming-இல் முக்கியமான இடத்தைப் பெற்றுள்ளது. Program இயங்கும்போது computer-இல் என்ன நடக்கிறது என்பதைப் புரிந்துகொள்ள விரும்புபவர்களுக்கு C நல்ல தொடக்கமாக அமைகிறது.

C இன்னும் ஏன் பயன்படுகிறது என்பதைச் சில காரணங்களுடன் பார்ப்போம்:

- **பல வகையான சாதனங்களில் C பயன்படுத்தப்படுகிறது.** சிறிய [microcontrollers](https://en.wikipedia.org/wiki/Microcontroller) முதல் embedded devices, desktop apps, servers, operating systems வரை இதைக் காணலாம்.

- **Runtime overhead குறைவு.** C-க்கு [garbage collector](https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)) கட்டாயமில்லை. எவ்வளவு memory தேவை, எப்போது allocate செய்ய வேண்டும், எப்போது release செய்ய வேண்டும் என்பதைப் பெரும்பாலும் code-இல் நீங்களே குறிப்பிடுகிறீர்கள். Memory குறைவான சாதனத்தில் program எழுதும்போது இந்தத் தகவல் மிகவும் பயனுள்ளதாக இருக்கும்.

- **[ABI](https://en.wikipedia.org/wiki/Application_binary_interface) பரவலாக ஆதரிக்கப்படுகிறது.** Compile செய்யப்பட்ட code-இன் இரண்டு பகுதிகள் ஒன்றுடன் ஒன்று எப்படி வேலை செய்ய வேண்டும் என்பதை ABI வரையறுக்கிறது. Functions எப்படியழைக்கப்படுகின்றன, arguments மற்றும் return values எப்படி அனுப்பப்படுகின்றன, data memory-இல் எப்படி அமைக்கப்படுகிறது என்பவை இதில் அடங்கும்.

  ஒரு platform-இன் C ABI-ஐப் பின்பற்றினால் வேறொரு மொழியில் எழுதப்பட்ட program கூட C library function-ஐ அழைக்க முடியும். அதனால்தான் பல software-களின் interface C-இல் இருக்கும். உதாரணமாக, operating system வழங்கும் [system calls](https://en.wikipedia.org/wiki/System_call)-ஐ நேரடியாகப் பயன்படுத்துவதற்குப் பதிலாக C library wrappers மூலம் programs அவற்றை அணுகலாம்.

- **எழுதும் முறையை நீங்களே தேர்வு செய்யலாம்.** C ஒரு குறிப்பிட்ட programming style-ஐக் கட்டாயப்படுத்துவதில்லை. நீங்கள் தீர்க்க வேண்டிய பிரச்சினைக்கு ஏற்றவாறு code-ஐ அமைக்க முடியும்.

- **பல software-களின் அடிப்படையாக C இருக்கிறது.** Operating systems, databases, compilers, developer tools மற்றும் programming language implementations பல C-இல் எழுதப்பட்டுள்ளன அல்லது C-இன் தாக்கத்தைக் கொண்டுள்ளன. Python, Ruby, PHP, Perl ஆகியவற்றின் பல implementations பெரும்பாலும் C அல்லது C++-இல் எழுதப்பட்டவை.

  பல நவீன மொழிகளின் syntax மற்றும் கருத்துகள் C-இலிருந்து வந்துள்ளன. C கற்றுக்கொண்டால் Python, JavaScript, Java ஆகியவற்றில் பயன்படுத்தும் சில வசதிகளின் பின்னால் என்ன நடக்கிறது என்பதைப் புரிந்துகொள்ள முடியும்.
