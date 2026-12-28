### Documentation மற்றும் Source Code ஆகியவற்றைப் படிப்பது

போகப் போக நீங்கள் செய்ய நினைக்கும் வேலையை அப்படியே சொல்லித் தரும் tutorial கிடைக்காது. அப்போது documentation படிக்கத் தெரிந்திருக்க வேண்டும். File-இல் இருந்து data படிக்க `fread` பயன்படுத்தியிருப்பீர்கள். அது return செய்யும் value என்ன குறிக்கிறது, file முடிந்ததை எப்படி தெரிந்துகொள்ளலாம்? Tutorial-இல் சொல்லாவிட்டாலும் documentation-இல் அந்த விவரங்கள் கிடைக்கும்.

Linux-இல் system calls, library functions-க்கு manual pages பார்க்கலாம். `man 2 read` என்பது `read` system call interface; `man 3 printf` என்பது `printf` library function பற்றியது. எந்த platform, எந்த version-க்கான documentation படிக்கிறீர்கள் என்று கவனியுங்கள். ஒரு OS அல்லது compiler support செய்யும் behavior மற்றொன்றில் இருக்க வேண்டியதில்லை.

Source code-இலும் கற்றுக்கொள்ளலாம். Library முழுவதையும் முதலில் இருந்து படிக்க வேண்டியதில்லை. நீங்கள் பயன்படுத்திய ஒரு function-இல் தொடங்கி அதன் calls-ஐ பின்பற்றுங்க. Data எங்கு store ஆகிறது, error வந்தால் என்ன நடக்கிறது என்பதைப் பாருங்கள். புரிந்தது சரியாக என்று ஒரு சிறிய program எழுதி test செய்யலாம்.
