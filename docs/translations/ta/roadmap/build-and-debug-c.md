### C programs-ஐ build & debug பண்ணுறது

C program எழுதும்போது பொதுவா ரெண்டு வகையான problem வரும். Build ஆகும் போதே ஒரு தவறு வரலாம்; executable கிடைக்காது. இல்லனா build success, ஆனா run பண்ணும்போது எதிர்பார்த்த மாதிரி program வேலை செய்யாது. IDE பயன்படுத்திப் பழகியிருந்தாலும் terminal-ல compiler, debugger-ஐ நேரடியா பயன்படுத்தத் தெரிஞ்சிருந்தா ரெண்டையும் புரிஞ்சுக்க உதவும்.

#### Source Code-ல இருந்து Program வரைக்கும்

C program build பண்ணும்போது நேரடியா executable கிடைக்கிறதில்லை; நடுவுல சில stages இருக்கு. முதல்ல [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) `#include` மாதிரி directives-ஐ process பண்ணும். அதன் பிறகு compiler source-ல இருந்து assembly generate பண்ணும். Assembler அதை object file-ஆ மாற்றும். கடைசியா [linker](https://en.wikipedia.org/wiki/Linker_(computing)) object files, required libraries-ஐ சேர்த்து executable உருவாக்கும்.

கீழே GCC commands Unix-like terminal-க்கானவை. Windows-ல WSL அல்லது பொருத்தமான GCC toolchain பயன்படுத்தலாம். `main.c`-ல சின்ன C program save பண்ணி ஆரம்பிங்க:

```c
#include <stdio.h>

int main(void) {
    int total = 2 + 3;
    printf("%d\n", total);
    return 0;
}
```

```bash
gcc -E main.c -o main.i  # preprocess
gcc -S main.i -o main.s  # compile to assembly
gcc -c main.s -o main.o  # assemble to an object file
gcc main.o -o main       # link the executable
./main
```

பொதுவா `gcc main.c -o main` மூலமா இதே program-ஐ build பண்ணலாம். ஆனா தனித்தனி stages என்ன generate பண்ணுது என்று intermediate files-ஐ பார்த்துப் புரிஞ்சுக்கலாம். குறிப்பா [Read What the Compiler Writes](3-assembly/read-what-the-compiler-writes.md)-ல இருந்த assembly பற்றி பாருங்க.

Error எந்த stage-ல வருதுன்னு தெரிஞ்சா எதைப் பார்க்கணும்னு புரியும். Function declare பண்ணி code-ல call பண்ணினா compiler-க்கு அந்த call compile பண்ணத் தேவையான info இருக்கலாம். ஆனா linker அந்த function-வோட actual definition object file அல்லது library-ல கண்டுபிடிக்கணும். கிடைக்கலனா source compile ஆனாலும் linker error வரும். Build success ஆகி program தப்பா behave பண்ணுதுன்னா execution நேரத்துல என்ன நடக்குதுன்னு பார்க்கணும்.

#### Code-ஐ Debug பண்ணுறது

Code-ல பல இடத்துல values print பண்ணி program என்ன பண்ணுதுன்னு பார்க்கலாம். ஆனா problem complex ஆகும்போது நிறைய print statements சேர்க்காம ஒரு particular instruction அல்லது source line-ல program pause பண்ணிட்டு state inspect பண்ணணும்னு தோணலாம். Debugger இதுக்கு உதவும். [call stack](https://en.wikipedia.org/wiki/Call_stack)-ம் பார்க்கலாம்; program crash ஆன function வரைக்கும் எந்த calls வழியா வந்துச்சுன்னு கண்டுபிடிக்கலாம்.

Debug information-கூட program-ஐ compile பண்ணி GDB ஆரம்பிங்க:

```bash
gcc -std=c17 -Wall -Wextra -g -O0 main.c -o main
gdb ./main
```

GDB-க்குள்ள இந்த commands முயற்சி பண்ணுங்க:

```text
break main
run
next
print total
quit
```

Breakpoint காரணமா `main`-ல GDB நிறுத்தும். `next` மூலம் ஒவ்வொரு statement-ஆ execute பண்ணி `total` assignment முடிஞ்சதும் `print` மூலம் variable value inspect பண்ணலாம். Calculation-ஐ மாற்றி rebuild பண்ணி இதே steps திரும்பிப் பாருங்க.

> Bug fix பண்ணியதும் அதே input திரும்ப test பண்ணுங்க. Empty input, ஒரு element மட்டும், program handle பண்ண வேண்டிய largest value போன்ற cases-ஐயும் test பண்ணுங்க. அந்த cases-ஐ tests-ஆ வச்சுக்கிட்டா அதே bug மீண்டும் வந்தாலும் கண்டுபிடிக்கலாம். Warnings, sanitizers பற்றி [How to Stay Safe in C](../fundamentals/c/safety.md)-ல இருக்கு.

**Resources**

- **[GCC Command Options](https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html)**
- **[Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)**
