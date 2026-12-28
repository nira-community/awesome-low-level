### C programs-ஐ build & debug செய்வது

C program எழுதும்போது பொதுவாக இரண்டு வகையான சிக்கல் வரும். Build ஆகும் போதே ஒரு தவறு வரலாம்; executable கிடைக்காது. இல்லையெனில் build success, ஆனால் run செய்யும்போது எதிர்பார்த்தபடி program வேலை செய்யாது. IDE பயன்படுத்திப் பழகியிருந்தாலும் terminal-இல் compiler, debugger-ஐ நேரடியாகப் பயன்படுத்தத் தெரிந்திருந்தால் இரண்டையும் புரிந்துகொள்ள உதவும்.

#### Source Code-இல் இருந்து Program வரை

C program build செய்யும்போது நேரடியாக executable கிடைப்பதில்லை; நடுவில் சில stages இருக்கிறது. முதலில் [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) `#include` போன்ற directives-ஐ process செய்யும். அதன் பிறகு compiler source-இல் இருந்து assembly generate செய்யும். Assembler அதை object file-ஆக மாற்றும். கடைசியாக [linker](https://en.wikipedia.org/wiki/Linker_(computing)) object files, required libraries-ஐ சேர்த்து executable உருவாக்கும்.

கீழே GCC commands Unix-like terminal-க்கானவை. Windows-இல் WSL அல்லது பொருத்தமான GCC toolchain பயன்படுத்தலாம். `main.c`-இல் சிறிய C program save செய்து தொடங்குங்கள்:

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

பொதுவாக `gcc main.c -o main` மூலம் இதே program-ஐ build செய்யலாம். ஆனால் தனித்தனி stages என்ன generate செய்கிறது என்று intermediate files-ஐ பார்த்துப் புரிந்துகொள்ளலாம். குறிப்பாக [Read What the Compiler Writes](3-assembly/read-what-the-compiler-writes.md)-இல் இருந்த assembly பற்றி பாருங்கள்.

Error எந்த stage-இல் வருகிறது என்று தெரிந்தால் எதைப் பார்க்க வேண்டும் என்று புரியும். Function declare செய்து code-இல் call செய்தால் compiler-க்கு அந்த call compile செய்யத் தேவையான info இருக்கலாம். ஆனால் linker அந்த function-இன் உண்மையான definition object file அல்லது library-இல் கண்டுபிடிக்க வேண்டும். கிடைக்காவிட்டால் source compile ஆனாலும் linker error வரும். Build success ஆகி program தவறாக behave செய்கிறது என்றால் execution நேரத்தில் என்ன நடக்கிறது என்று பார்க்க வேண்டும்.

#### Code-ஐ Debug செய்வது

Code-இல் பல இடத்தில் values print செய்து program என்ன செய்கிறது என்று பார்க்கலாம். ஆனால் சிக்கல் complex ஆகும்போது நிறைய print statements சேர்க்காம ஒரு குறிப்பிட்ட instruction அல்லது source line-இல் program pause செய்துவிட்டு state inspect செய்ய வேண்டும் என்று தோன்றலாம். Debugger இதற்கு உதவும். [call stack](https://en.wikipedia.org/wiki/Call_stack)-ம் பார்க்கலாம்; program crash ஆன function வரை எந்த calls வழியாக வந்தது என்று கண்டுபிடிக்கலாம்.

Debug information-உடன் program-ஐ compile செய்து GDB தொடங்குங்கள்:

```bash
gcc -std=c17 -Wall -Wextra -g -O0 main.c -o main
gdb ./main
```

GDB-க்குள்ள இந்த commands முயற்சி செய்யுங்கள்:

```text
break main
run
next
print total
quit
```

Breakpoint காரணமாக `main`-இல் GDB நிறுத்தும். `next` மூலம் ஒவ்வொரு statement-ஆக execute செய்து `total` assignment முடிந்ததும் `print` மூலம் variable value inspect செய்யலாம். Calculation-ஐ மாற்றி rebuild செய்து இதே steps திரும்பிப் பாருங்கள்.

> Bug fix செய்ததும் அதே input மீண்டும் test செய்யுங்கள். Empty input, ஒரு element மட்டும், program handle செய்ய வேண்டிய largest value போன்ற cases-ஐயும் test செய்யுங்கள். அந்த cases-ஐ tests-ஆக வைத்துக்கொண்டால் அதே bug மீண்டும் வந்தாலும் கண்டுபிடிக்கலாம். Warnings, sanitizers பற்றி [How to Stay Safe in C](../fundamentals/c/safety.md)-இல் இருக்கிறது.

**Resources**

- **[GCC Command Options](https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html)**
- **[Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)**
