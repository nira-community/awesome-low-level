### C programs-ஐ build & debug செய்வது

C program வேலை செய்யவில்லை என்றால், இரண்டு விதமான சிக்கல்கள் இருக்கலாம். ஒன்று, build-இலேயே error வந்து executable உருவாகாமல் போகலாம். மற்றொன்று, executable உருவாகிவிடும் — ஆனால் அதை இயக்கும்போது எதிர்பார்த்தபடி வேலை செய்யாது. நீங்கள் IDE பயன்படுத்தினாலும், terminal-இல் compiler மற்றும் debugger-ஐ நேரடியாகப் பயன்படுத்தத் தெரிந்திருந்தால் இந்த இரண்டு சிக்கல்களையும் சுலபமாகப் புரிந்துகொள்ளலாம்.

#### Source code-இலிருந்து executable வரை

C source code நேரடியாக executable-ஆக மாறாது. முதலில் [preprocessor](https://en.wikipedia.org/wiki/C_preprocessor) `#include` போன்ற directives-ஐக் கையாளும். அடுத்து compiler அந்த code-ஐ assembly-ஆக மாற்றும்; assembler அதை object file-ஆக மாற்றும். கடைசியில் [linker](https://en.wikipedia.org/wiki/Linker_(computing)), தேவையான object files மற்றும் libraries-ஐ இணைத்து executable-ஐ உருவாக்கித்தரும்.

கீழே இருக்கும் GCC commands Unix-like terminal-க்கானவை. Windows-இல் WSL அல்லது பொருத்தமான GCC toolchain-ஐப் பயன்படுத்தலாம். முதலில் இந்தச் சிறிய C program-ஐ `main.c` என்று சேமியுங்கள்:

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

பொதுவாக `gcc main.c -o main` என்ற ஒரே command-லேயே இந்த program-ஐ build செய்யலாம். ஆனால் ஒவ்வொரு stage-உம் உருவாக்கும் files-ஐத் தனித்தனியாகப் பார்த்தால், உள்ளே என்ன நடக்கிறது என்பது தெளிவாகப் புரியும். குறிப்பாக [Compiler உருவாக்கும் assembly-ஐப் படிப்பது](3-assembly/read-what-the-compiler-writes.md) பகுதியில் இருக்கும் assembly-ஐப் பாருங்கள்.

Error எந்த stage-இல் வந்தது என்று தெரிந்தால், எங்கே தேட வேண்டும் என்பதும் எளிதாகப் புரியும். உதாரணமாக, ஒரு function-ஐ declare செய்து call செய்திருக்கிறீர்கள் என்று வைத்துக்கொள்வோம். அந்த call-ஐ compile செய்ய compiler-க்கு அதுவே போதும். ஆனால் அந்த function-இன் உண்மையான definition ஏதாவது object file அல்லது library-இல் இருக்கிறதா என்று linker-தான் தேட வேண்டும் — அது கிடைக்காவிட்டால், source compile ஆனாலும் linker error வரும். Build வெற்றிகரமாக முடிந்தும் output தவறாக இருந்தால், program இயங்கும்போது உள்ளே என்ன நடக்கிறது என்பதைப் பார்க்க வேண்டும்.

#### Code-ஐ debug செய்வது

Program என்ன செய்கிறது என்று பார்க்க பல இடங்களில் values print செய்யலாம். ஆனால் பெரிய சிக்கல் வரும்போது, ஒவ்வொரு வரியிலும் print போடுவதைவிட ஒரு குறிப்பிட்ட instruction அல்லது source line-இல் program-ஐ நிறுத்தி அதன் state-ஐப் பார்ப்பதுதான் எளிது. Debugger அந்த வேலையைச் சுலபமாக்கும். [call stack](https://en.wikipedia.org/wiki/Call_stack)-ஐப் பார்த்தால், எந்தெந்த function calls வழியாக program crash ஆன இடத்திற்கு வந்தது என்பதையும் தெரிந்துகொள்ளலாம்.

Debug information சேர்த்து program-ஐ compile செய்து, GDB-ஐத் தொடங்குங்கள்:

```bash
gcc -std=c17 -Wall -Wextra -g -O0 main.c -o main
gdb ./main
```

GDB-இல் இந்த commands-ஐப் பயன்படுத்திப் பாருங்கள்:

```text
break main
run
next
print total
quit
```

Breakpoint வைத்திருப்பதால் GDB `main`-இல் program-ஐ நிறுத்தும். `next` கொடுத்து ஒவ்வொரு statement-ஆக நகர்ந்து, `total`-க்கு value set ஆகும் வரி முடியும் வரை போங்கள். பிறகு `print` மூலம் variable-இன் மதிப்பைப் பாருங்கள். Calculation-ஐ மாற்றி, மீண்டும் build செய்து இதே போலச் சோதித்துப் பாருங்கள்.

> Bug-ஐ சரிசெய்த பிறகு, அதே input-ஐ மீண்டும் சோதியுங்கள். Empty input, ஒரே ஒரு element, program கையாள வேண்டிய அதிகபட்ச value — இதுபோன்ற cases-ஐயும் test செய்து பாருங்கள். இவற்றை tests-ஆக வைத்திருந்தால், அதே தவறு மறுபடியும் வந்தால் உடனே பிடித்துவிடலாம். Warnings மற்றும் sanitizers பற்றி [C-இல் பாதுகாப்பாக code எழுதுவது எப்படி?](../fundamentals/c/safety.md) பகுதியில் படிக்கலாம்.

**Resources**

- **[GCC Command Options](https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html)**
- **[Debugging with GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)**
