### Documentation மற்றும் Source Code படிக்குறது

போகப் போக நீங்க செய்ய நினைக்கிற வேலையை அப்படியே சொல்லித் தர்ற tutorial கிடைக்காது. அப்ப documentation படிக்கத் தெரிஞ்சிருக்கணும். File-ல இருந்து data படிக்க `fread` பயன்படுத்தியிருப்பீங்க. அது return பண்ற value என்ன குறிக்குது, file முடிஞ்சதை எப்படி தெரிஞ்சுக்கலாம்? Tutorial-ல சொல்லலனாலும் documentation-ல அந்த details கிடைக்கும்.

Linux-ல system calls, library functions-க்கு manual pages பார்க்கலாம். `man 2 read` என்பது `read` system call interface; `man 3 printf` என்பது `printf` library function பற்றியது. எந்த platform, எந்த version-க்கான documentation படிக்கிறீங்கன்னு கவனிங்க. ஒரு OS அல்லது compiler support பண்ற behavior இன்னொன்றுல இருக்கணும்னு இல்லை.

Source code-லயும் கத்துக்கலாம். Library முழுவதையும் முதல்ல இருந்து படிக்கணும்னு இல்ல. நீங்க பயன்படுத்திய ஒரு function-ல ஆரம்பிச்சு அதோட calls-ஐ follow பண்ணுங்க. Data எங்க store ஆகுது, error வந்தா என்ன நடக்குது என்பதைப் பாருங்க. புரிஞ்சது சரியா என்று ஒரு சின்ன program எழுதி test பண்ணலாம்.
